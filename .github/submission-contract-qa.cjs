#!/usr/bin/env node
const fs=require('fs'),path=require('path'),cp=require('child_process');
const {pathToFileURL}=require('url');
const {chromium}=require('./qa-run/node_modules/playwright');
const {validate:validateGuideIdentity,selfTest:identitySelfTest}=require('./guide-identity-qa.cjs');
const destinationEntries=require('./wayfinder-destination-entries.cjs');
const root=path.resolve(__dirname,'..'),issues=[],args=process.argv.slice(2);
const evidenceDir=process.env.WF_QA_EVIDENCE_DIR;
const evidenceRows=[];
if(evidenceDir)fs.mkdirSync(path.resolve(root,evidenceDir),{recursive:true});
const fail=(p,msg)=>issues.push(p+': '+msg);
const check=(ok,p,msg)=>{if(!ok)fail(p,msg)};
function changed(){
 try{
 const b=process.env.GITHUB_EVENT_BEFORE,h=process.env.GITHUB_SHA||'HEAD';
 return cp.execFileSync('git',b&&!/^0+$/.test(b)?['diff','--name-only',b,h]:['diff','--name-only','HEAD^','HEAD'],{cwd:root,encoding:'utf8'}).trim().split(/\r?\n/).filter(x=>/^(Tech|CS|AAVTC)\/\d{7}\.html$/.test(x));
 }catch{return []}
}
const master='templates/wayfinder-master.html',gold='CS/2090106.html';
const UPCOMING={
 Tech:['3050101','3050102','3050103','3050104','3050105','3050106','3050201','3050202','3050203','3050204','3050205','3050206','3050207','3050208','3050209','3050210','3050211','3050212'],
 CS:['2090105','2090106','2090201','2090202','2090203','2090204','2090205','2090206','2090207','2090208','2090209','2090210'],
 AAVTC:['1040101','1040102','1040103','1040104','1040105','1040201','1040202','1040203','1040204','1040205']
};
// Participation-only bonus studios are not graded and do not have Collector submissions. Verify their identity separately.
const participationOnly=['Tech/3050107.html'];
const allUpcoming=Object.entries(UPCOMING).flatMap(([course,ids])=>ids.map(id=>course+'/'+id+'.html'));

const canonical=fs.readFileSync(path.join(root,master),'utf8');
const capture=(source)=>{const a=source.indexOf('function assemble(which){'),b=source.indexOf('/* Mastery workflow:',a);return a>=0&&b>a?source.slice(a,b).trim():'';};
const canonicalAssembler=capture(canonical);
const sharedSegments=[
 ['function copyText(text){','function evidenceAnswer(key){'],
 ['function evidenceAnswer(key){','function createEvidence(key){'],
 ['function createEvidence(key){','function submitEvidence(key){'],
 ['function submitEvidence(key){','function assemble(which){'],
 ['function submitResponse(which){','function questionStatus(which){']
];
function sharedPiece(source,start,end){
 const a=source.indexOf(start),b=source.indexOf(end,a);
 return a>=0&&b>a?source.slice(a,b).trim():'';
}

const files=[...new Set(args.includes('--master-only')?[master]:[master,gold,...(args.includes('--changed')?changed():[]),...(args.includes('--all-upcoming')?allUpcoming:[]),...args.filter(x=>/^(Tech|CS|AAVTC)\/\d{7}\.html$/.test(x))])];
async function run(){
 identitySelfTest();destinationEntries.selfTest();
 const browser=await chromium.launch({headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
 try{for(const f of files){
 const p=path.join(root,f);
 if(!fs.existsSync(p)){fail(f,'missing HTML');continue}
 const html=fs.readFileSync(p,'utf8');
 if(/^(Tech|CS|AAVTC)\/\d{7}\.html$/.test(f))for(const issue of validateGuideIdentity(f,html))fail(f,issue);

 // Captain-approved ungraded semester-review guides only. Other Unit 00 work
 // remains subject to the normal Collector submission contract.
 if(['Tech/3000101.html','CS/2000101.html','AAVTC/1000101.html'].includes(f)){
   const day=path.basename(f,'.html');
   check(html.includes('name="wf-practice" content="local-review"'),f,'missing local practice identity');
   check(html.includes('name="wf-dayid" content="'+day+'"'),f,'wrong practice DayID');
   check(!/docs\.google\.com\/forms|WAYFINDER_CONFIG|<form\b/i.test(html),f,'practice must not submit to Collector');
   for(const width of [1280,390]){
     const page=await browser.newPage({viewport:{width,height:800}});
     const errors=[],network=[];page.on('pageerror',e=>errors.push(e.message));
     await page.route(/^https?:\/\//,route=>{network.push(route.request().url());return route.abort()});
     try{
       await page.goto(pathToFileURL(p).href,{waitUntil:'domcontentloaded'});
       const sections=page.locator('#study section');
       check(await sections.count()===10,f,'ten study sections');
       check(await page.locator('#study fieldset').count()===100,f,'100 practice questions');
       check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),f,'practice horizontal overflow '+width);
       const data=await page.evaluate(()=>JSON.parse(document.getElementById('study-data').textContent));
       check(data.length===10&&data.every(s=>s.questions.length===10&&s.questions.every(q=>q.correct.length&&q.correct.every(x=>Number.isInteger(x)&&x>=0&&x<q.options.length))),f,'valid answer data');
       const first=sections.first(),questions=first.locator('fieldset');
       for(let i=0;i<10;i++)for(const choice of data[0].questions[i].correct)await questions.nth(i).locator('input').nth(choice).check();
       await first.getByRole('button',{name:'Check Section'}).click();
       check((await first.locator('.status').innerText()).startsWith('10 / 10 correct'),f,'perfect response score');
       check(await first.locator('.feedback.good:visible').count()===10,f,'correct feedback');
       await sections.nth(1).getByRole('button',{name:'Check Section'}).click();
       check((await sections.nth(1).locator('.status').innerText()).includes('10 unanswered'),f,'blank response feedback');
       page.once('dialog',d=>d.accept());
       await page.getByRole('button',{name:'Reset All Practice'}).click();
       check(await page.locator('#study input:checked').count()===0,f,'reset clears answers');
       check((await page.locator('#progress').innerText()).startsWith('0 of 10'),f,'reset clears scores');
       check(await page.locator('#study .feedback:visible').count()===0,f,'reset clears feedback');
       check(errors.length===0&&network.length===0,f,'offline practice errors '+errors.join('; '));
     }finally{await page.close();}
   }
   continue;
 }
 const js=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
 check(/execCommand\(\s*['"]copy['"]\s*\)/.test(js),f,'must use synchronous copy');
 check(!/navigator\.(?:clipboard|permissions)\b/.test(js),f,'permission API forbidden');
 if(f!==master&&f!==gold)check(canonicalAssembler&&capture(html)===canonicalAssembler,f,'submission assembler has drifted from the universal master; rebuild from master, never customize question code');
 if(f!==master&&f!==gold)for(const [start,end] of sharedSegments)check(sharedPiece(html,start,end)===sharedPiece(canonical,start,end),f,'shared engine function drift '+start);
 check(!/window\.open\(\s*['"]about:blank|tab\.location\.replace/.test(js),f,'copy must precede Form opening');
 check(!/manual-copy-fallback|showManualCopy|showManualSection|manual-form-link/.test(html),f,'extra fallback UI forbidden');
 try{new(require('vm').Script)(js)}catch(e){fail(f,'JS syntax '+e.message)}
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[],network=[];page.on('pageerror',e=>errors.push(e.message));
 if(evidenceDir&&f.startsWith('Tech/30502'))await page.route(/^https?:\/\//,route=>{network.push(route.request().url());return route.abort()});
 await page.goto(pathToFileURL(p).href,{waitUntil:'domcontentloaded'});
 const pairs=await page.evaluate(()=>({
  section:[...document.querySelectorAll('button.section-build[data-n]')].map(x=>x.dataset.n),
  evidence:[...document.querySelectorAll('button.evidence-create[data-submission]')].map(x=>x.dataset.submission),
  question:[...document.querySelectorAll('button.create-response[data-question]')].map(x=>x.dataset.question),
  questionShells:['q1','q2'].filter((slot,n)=>document.querySelector(n===0?'#masteryOne,[data-question=one],[data-assembler=one]':'#masteryTwo,[data-question=two],[data-assembler=two]')),
  xtra:['tempCopy','studioCopy'].filter(x=>document.getElementById(x)),
  legacy:document.querySelectorAll('button.section-copy,button.copy,a.submit[data-submission],textarea.manual-response,.manual-copy-fallback').length,
  previews:document.querySelectorAll('.assembled-preview').length
 }));
 if(f===master){
  const captured=await page.evaluate(()=>{
   const root=document.querySelector('[data-assembler="two"]'),original=root.innerHTML;
   root.innerHTML='<div data-answer-part data-type="multiple-choice"><fieldset><legend>Part A — Choose</legend><label><input type="radio" name="qaChoice" data-phrase="Selected true" value="true">True</label></fieldset></div><div data-answer-part data-type="open-response"><label>Part B — Explain</label><textarea data-open-response></textarea></div><div data-answer-part data-type="fill-blank" data-sentence="The answer is {blank} and {blank}."><label>Part C — Complete</label><input data-blank><input data-blank></div>';
   const empty=assemble('two');
   root.querySelector('[name="qaChoice"]').checked=true;
   root.querySelector('textarea').value='I gave a reason';
   root.querySelectorAll('[data-blank]')[0].value='first';
   const partial=assemble('two');
   root.querySelectorAll('[data-blank]')[1].value='second';
   const full=assemble('two');
   root.innerHTML=original;
   return {empty,partial,full};
  });
  check(captured.empty.ok&&captured.empty.text.includes('[Not answered:'),f,'blank evidence must be previewable');
  check(captured.partial.ok&&captured.partial.text.includes('Selected true')&&captured.partial.text.includes('I gave a reason')&&captured.partial.text.includes('[Not answered: blank 2]'),f,'partial evidence preserves answers and identifies missing blank');
  check(captured.full.ok&&!captured.full.text.includes('[Not answered:'),f,'fully filled evidence has no incomplete markers');
 }
 if(f!==master&&f!==gold){
  const keys=destinationEntries.active(await page.evaluate(()=>Object.entries(WAYFINDER_CONFIG.destinations||{}).map(([slot,url])=>{
   let full='';try{full=new URL(url).searchParams.get('entry.1954781253')||''}catch(e){}
   return {slot,full,url};
  })),pairs.questionShells);
  const day=path.basename(f,'.html');
  check(keys.length>0&&keys.every(x=>/^\d{12}$/.test(x.full)&&x.full.startsWith(day)),f,'all Form destination keys must be full unique DayID-prefixed 12-digit identities');
  check(new Set(keys.map(x=>x.full)).size===keys.length,f,'duplicate full Form destination key');
  for(const [slot,suffix] of [['warm','09998'],['temp','29999'],['labs','20000']]){
   const key=keys.find(x=>x.slot===slot);if(key)check(key.full===day+suffix,f,slot+' must use its reserved Xtra suffix');
  }
 }
 check(pairs.legacy===0,f,'legacy or third copy control');
 check(pairs.previews>0,f,'one preview required');
 check(pairs.section.length+pairs.evidence.length+pairs.question.length+pairs.xtra.length>0,f,'no response controls');
 for(const n of pairs.section)check(await page.locator('#section'+n+' button.section-submit').count()===1,f,'section '+n+' final control');
 for(const n of pairs.evidence)check(await page.locator('button.evidence-final[data-submission="'+n+'"]').count()===1,f,n+' final control');
 for(const n of pairs.question)check(await page.locator('button.finalize-response[data-question="'+n+'"]').count()===1,f,n+' final control');
 for(const n of pairs.xtra)check(await page.locator('#'+(n==='tempCopy'?'tempSubmit':'studioSubmit')).count()===1,f,n+' final control');
 if(f===gold){
  await page.evaluate(()=>{
    window.qaOrder=[];window.qaForm='';
    const native=document.execCommand.bind(document);
    document.execCommand=(c)=>{if(c==='copy')window.qaOrder.push('copy');return native(c)};
    window.open=(url)=>{window.qaOrder.push('open');window.qaForm=url;return null};
  });
  async function verify(create,submit,preview,name){
   check(await page.locator(submit).isDisabled(),f,name+' initially disabled');
   await page.locator(create).click();
   check(await page.locator(preview).isVisible(),f,name+' preview visible');
   const expected=await page.locator(preview).innerText();
   check(expected.length>0,f,name+' assembled answer');
   check(await page.locator(submit).isEnabled(),f,name+' enabled after create');
   await page.evaluate(()=>{window.qaOrder=[];window.qaForm=''});
   await page.locator(submit).click();
   const result=await page.evaluate(()=>({order:window.qaOrder.join(','),url:window.qaForm}));
   check(result.order==='copy,open',f,name+' copies BEFORE opening Form');
   check(/docs\.google\.com\/forms\//.test(result.url),f,name+' school Form destination');
   await page.evaluate(()=>{const a=document.createElement('textarea');a.id='qaPaste';document.body.append(a);a.focus()});
   await page.keyboard.press('ControlOrMeta+V');
   check((await page.locator('#qaPaste').inputValue())===expected,f,name+' actual clipboard PASTE matches preview');
   await page.locator('#qaPaste').evaluate(x=>x.remove());
  }
  for(let n=1;n<=4;n++){
   const items=page.locator('#section'+n+' fieldset.assessment-item');
   for(let i=0;i<await items.count();i++){
    const item=items.nth(i),radio=item.locator('input[type=radio]');
    if(await radio.count())await radio.first().check();
    const fields=item.locator('textarea,input[type=text]');
    for(let j=0;j<await fields.count();j++)await fields.nth(j).fill('QA response '+n+' '+i+' '+j);
   }
   await verify('#section'+n+' button.section-build','#submit'+n,'#preview'+n,'Section '+n);
  }
  await page.locator('input[name=tempConfidence]').first().check();
  await page.locator('#temperatureFeedback').fill('QA confidence');
  await verify('#tempCopy','#tempSubmit','#tempPreview','TEKS Temperature');
  await page.locator('#studioEvidence').fill('QA creative evidence');
  await verify('#studioCopy','#studioSubmit','#studioPreview','Creative Studio');
  await page.locator('#studioEvidence').fill('QA edited evidence');
  check(await page.locator('#studioSubmit').isDisabled(),f,'edit disables final');
 }

 // All newly changed course guides must actually copy their own assembled answers.
 // The CS reference above tests every assessment slot; these probes prevent a future
 // Learn/Perform/Recovery variant from silently reverting to popup-first behavior.
 if(f!==master&&f!==gold){
   await page.evaluate(()=>{
     window.qaOrder=[];window.qaForm='';
     const original=document.execCommand.bind(document);
     document.execCommand=(name)=>{if(name==='copy')window.qaOrder.push('copy');return original(name)};
     window.open=(url)=>{window.qaOrder.push('open');window.qaForm=url;return null};
   });
   async function validate(create,final,preview,label){
     if(!await page.locator(create).isVisible())return;
     check(await page.locator(final).isDisabled(),f,label+' starts disabled');
     await page.locator(create).click();
     await page.waitForTimeout(720);
     check(await page.locator(preview).isVisible(),f,label+' read-only preview appears');
     const expected=await page.locator(preview).innerText();
     check(expected.length>0,f,label+' response assembled');
     if(evidenceDir&&/empty|partial/.test(label))check(expected.includes('[Not answered:'),f,label+' missing pieces explicitly captured');
     check(await page.locator(final).isEnabled(),f,label+' enables after Create');
     await page.evaluate(()=>{window.qaOrder=[];window.qaForm=''});
     await page.locator(final).click();
     const actual=await page.evaluate(()=>({order:window.qaOrder.join(','),url:window.qaForm}));
     check(actual.order==='copy,open',f,label+' copies BEFORE opening Form');
     check(/docs\.google\.com\/forms\//.test(actual.url),f,label+' verified Form destination');
     await page.evaluate(()=>{const ta=document.createElement('textarea');ta.id='qaPaste';document.body.append(ta);ta.focus()});
     await page.keyboard.press('ControlOrMeta+V');
     const pasteMatched=(await page.locator('#qaPaste').inputValue())===expected;
     check(pasteMatched,f,label+' real clipboard differs from preview');
     await page.locator('#qaPaste').evaluate(x=>x.remove());
     if(evidenceDir){
       await page.evaluate(()=>{window.qaSavedExec=document.execCommand;document.execCommand=()=>false;window.qaOrder=[];window.qaForm=''});
       await page.locator(final).click();
       check(await page.evaluate(()=>!window.qaForm&&!window.qaOrder.includes('open')),f,label+' copy failure must not open Form');
       await page.evaluate(()=>{document.execCommand=window.qaSavedExec});
       const field=page.locator(create).locator('xpath=ancestor::section[1]').locator('textarea,input[type=text]').first();
       if(await field.count()){
         await field.fill('QA edited after preview');
         check(await page.locator(final).isDisabled(),f,label+' edits invalidate reviewed response');
       }
       evidenceRows.push({file:f,checkpoint:label,clipboardPasteMatched:pasteMatched,copyBeforeOpen:actual.order==='copy,open'});
     }
   }
   async function fillRoot(root){
     const radios=await root.locator('input[type=radio]').evaluateAll(a=>[...new Set(a.map(x=>x.name))]);
     for(const name of radios){const a=root.locator('input[type=radio][name="'+name.replace(/"/g,'\\"')+'"]');if(await a.count())await a.first().check()}
     const boxes=root.locator('input[type=checkbox]');if(await boxes.count())await boxes.first().check();
     const selects=root.locator('select');for(let i=0;i<await selects.count();i++){const a=selects.nth(i);const choices=await a.locator('option').count();if(choices>1)await a.selectOption({index:1})}
     const fields=root.locator('textarea,input[type=text]');for(let i=0;i<await fields.count();i++)await fields.nth(i).fill('QA tested this concept carefully');
   }
   for(const n of pairs.section){
     if(evidenceDir)await validate('#section'+n+' button.section-build','#section'+n+' button.section-submit','#preview'+n,'empty section '+n);
     await fillRoot(page.locator('#section'+n));
     await validate('#section'+n+' button.section-build','#section'+n+' button.section-submit','#preview'+n,'section '+n);
   }
   for(const key of pairs.evidence){
     if(evidenceDir){
       if(key==='labs'){const checks=page.locator('.gate-check:visible');for(let i=0;i<await checks.count();i++)await checks.nth(i).check();}
       await validate('button.evidence-create[data-submission="'+key+'"]','button.evidence-final[data-submission="'+key+'"]','#'+key+'Preview','empty '+key);
     }
     if(key==='warm'&&await page.locator('#warmAnswer').isVisible()){await page.locator('#warmAnswer').fill('QA response for this scenario');const choices=page.locator('[data-warm-choices]');if(await choices.isVisible())await choices.locator('input[type=radio]').first().check();}
     if(key==='temp'&&await page.locator('#temperatureFeedback').isVisible()){await page.locator('input[name=tempConfidence]').first().check();await page.locator('#temperatureFeedback').fill('QA reflection on what I know');}
     if(key==='labs'){const checks=page.locator('.gate-check:visible');for(let i=0;i<await checks.count();i++)await checks.nth(i).check();if(await page.locator('#studioEvidence').isVisible())await page.locator('#studioEvidence').fill('QA creative design extension');}
     await validate('button.evidence-create[data-submission="'+key+'"]','button.evidence-final[data-submission="'+key+'"]','#'+key+'Preview',key);
   }
   for(const key of pairs.question){
     const root=page.locator('[data-assembler="'+key+'"]');
     if(evidenceDir)await validate('button.create-response[data-question="'+key+'"]','button.finalize-response[data-question="'+key+'"]',key==='one'?'#q1assembled':'#q2assembled','empty mastery '+key);
     if(evidenceDir&&await root.locator('select,input[type=radio],input[type=checkbox]').count())await validate('button.create-response[data-question="'+key+'"]','button.finalize-response[data-question="'+key+'"]',key==='one'?'#q1assembled':'#q2assembled','partial mastery '+key);
     await fillRoot(root);
     await validate('button.create-response[data-question="'+key+'"]','button.finalize-response[data-question="'+key+'"]',key==='one'?'#q1assembled':'#q2assembled','mastery '+key);
   }
   for(const k of pairs.xtra){
     if(k==='tempCopy'){await page.locator('input[name=tempConfidence]').first().check();await page.locator('#temperatureFeedback').fill('QA confidence test');}
     else await page.locator('#studioEvidence').fill('QA creative studio');
     await validate('#'+k,'#'+(k==='tempCopy'?'tempSubmit':'studioSubmit'),'#'+(k==='tempCopy'?'tempPreview':'studioPreview'),k);
   }
 }
 check(errors.length===0,f,'browser JS errors '+errors.join(';'));
 if(evidenceDir&&f.startsWith('Tech/30502')){
   check(network.length===0,f,'offline file attempted network resources '+network.join(','));
   for(const [label,width,height] of [['chromebook',1366,768],['mobile',390,844]]){
     await page.setViewportSize({width,height});
     check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),f,label+' horizontal overflow');
     await page.evaluate(async()=>{await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})))});
     const images=await page.evaluate(()=>[...document.images].map(im=>({alt:im.alt,loaded:im.complete&&im.naturalWidth>0})));
     check(images.every(im=>im.loaded),f,label+' embedded artwork load');
     const selectsFit=await page.locator('[data-answer-select]').evaluateAll(es=>es.every(el=>{const r=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1}));
     check(selectsFit,f,label+' answer dropdown exceeds its answer area');
     const comic=page.locator('#comicSlot');
     if(width<500&&await comic.isVisible()){
       await comic.focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(150);
       const canReadAll=await comic.evaluate(el=>el.scrollWidth>el.clientWidth&&el.scrollLeft>0);
       check(canReadAll,f,'mobile comic must have accessible local scrolling rather than hidden clipping');
     }
     await page.screenshot({path:path.resolve(root,evidenceDir,path.basename(f,'.html')+'-'+label+'.png'),fullPage:true});
     evidenceRows.push({file:f,viewport:label,width,height,images,networkRequests:network});
   }
 }
 await page.close();
 }}finally{await browser.close()}
}
run().then(()=>{const report={status:issues.length?'FAIL':'PASS',files,issues,evidence:evidenceRows};if(evidenceDir)fs.writeFileSync(path.resolve(root,evidenceDir,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(issues.length)process.exitCode=1}).catch(e=>{console.error(e);if(evidenceDir)fs.writeFileSync(path.resolve(root,evidenceDir,'error.txt'),String(e.stack||e));process.exitCode=1});
