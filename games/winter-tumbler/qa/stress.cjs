#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{performance,monitorEventLoopDelay}=require('node:perf_hooks');
// Example: node stress.cjs ../HoHoOhNo-v1.92.html --counts=2,4,8,12,16 --seconds=15
// Model: all contexts within one Node event loop; not a browser/GPU or separate-device benchmark.
// Actual unmodified HTML script is evaluated with a minimal DOM/audio/canvas shell.
// All accounts use isolated in-memory storage; real account endpoints are disabled.
const file=process.argv[2]||'HoHoOhNo-v1.92.html';
const html=fs.readFileSync(file,'utf8'), scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(x=>x.includes("const Account="));
assert.equal(scripts.length,1,'expected game script');const source=scripts[0];
const args=process.argv.slice(3),live=args.includes('--live'),counts=(args.find(x=>x.startsWith('--counts='))||'--counts=2,4,8,12,16').split('=')[1].split(',').map(Number),duration=Number((args.find(x=>x.startsWith('--seconds='))||'--seconds=15').split('=')[1]),bots=Number((args.find(x=>x.startsWith('--bots='))||'--bots=0').split('=')[1]);assert(counts.every(n=>Number.isInteger(n)&&n>=2&&n<=16&&n+bots<=16)&&duration>=2&&duration<=120&&bots>=0&&bots<=8);
// The public relay's free-tier limit is 100 events/second (send + delivered).
// Keep the live smoke test deliberately bounded; never turn the classroom relay
// into an unrestricted load generator. Use the local transport for capacity runs.
if(live)assert(counts.length===1&&counts[0]===2&&duration<=10,'live smoke only: 2 guests, <=10 seconds');
const pattern=(args.find(x=>x.startsWith('--pattern='))||'--pattern=staggered').split('=')[1];assert(['sync','staggered'].includes(pattern));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errors=[];
const noop=()=>{};const gradient={addColorStop:noop};const canvas=new Proxy({globalAlpha:1,measureText:s=>({width:String(s).length*8}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,getImageData:()=>({data:new Uint8ClampedArray(4)}),ellipse:(x,y,rx,ry)=>{if(rx<0||ry<0)throw Error('negative ellipse radius')}},{get:(o,k)=>k in o?o[k]:noop});
function dom(){
 const ids=new Map();let serial=0;
 class El{
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.style={setProperty:noop,removeProperty:noop};this.dataset={};this.children=[];this.value='';this.textContent='';this.checked=false;this.hidden=false;this.disabled=false;this.width=480;this.height=700;this.classList={add:noop,remove:noop,toggle:noop,contains:()=>false};}
  set id(v){this._id=v;ids.set(v,this)}get id(){return this._id}
  set innerHTML(v){this._html=v;this.children=[];for(const m of v.matchAll(/<(\w+)([^>]*?)>/g)){const a=m[2],id=a.match(/\bid=["']([^"']+)["']/),val=a.match(/\bvalue=["']([^"']+)["']/);if(id){const e=get(id[1]);e.tagName=m[1].toUpperCase();if(val)e.value=val[1];if(/\bchecked\b/.test(a))e.checked=true;}if(m[1]==='option'){const e=new El('option');e.value=val?.[1]||'';this.children.push(e);}}if(this.tagName==='SELECT'&&this.children.length)this.value=this.children[0].value;}
  get innerHTML(){return this._html||''}get options(){return this.children}get firstChild(){return this.children[0]}get firstElementChild(){return this.children[0]}get lastElementChild(){return this.children.at(-1)}get childNodes(){return this.children}
  append(...els){this.children.push(...els)}insertBefore(e,b){this.children.splice(Math.max(0,this.children.indexOf(b)),0,e)}appendChild(e){this.append(e);return e}prepend(...e){this.children.unshift(...e)}after(){}before(){}remove(){}replaceChildren(...e){this.children=e}
  addEventListener(){}removeEventListener(){}setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]??null}getContext(){return canvas}getBoundingClientRect(){return {x:0,y:0,left:0,top:0,width:480,height:700}}querySelector(s){return query(s)}querySelectorAll(s){return s==='option'?this.children:[]}scrollIntoView(){}focus(){}blur(){}click(){this.onclick?.()}showModal(){this.open=true}close(){this.open=false}
 }
 function get(id){if(!ids.has(id)){const e=new El();e.id=id;}return ids.get(id)}
 function query(s){if(s==='dialog[open]')return null;return get(s.replace(/^#/,''))}
 const doc={getElementById:get,createElement:t=>new El(t),querySelector:query,querySelectorAll:()=>[],addEventListener:noop,removeEventListener:noop,body:new El('body'),documentElement:new El('html'),hidden:false,visibilityState:'visible'};
 // Populate declared controls/defaults from the real HTML.
 for(const m of html.split('<script')[0].matchAll(/<(\w+)([^>]*?)>/g)){const id=m[2].match(/\bid=["']([^"']+)["']/);if(!id)continue;const e=get(id[1]);e.tagName=m[1].toUpperCase();const val=m[2].match(/\bvalue=["']([^"']+)["']/);if(val)e.value=val[1];e.checked=/\bchecked\b/.test(m[2]);}
 return doc;
}
function mockRelay(){const sockets=new Set();let tx=0,rx=0;return {stats:()=>({tx,rx}),Socket:class{constructor(){this.readyState=0;this.topics=new Set();this.bufferedAmount=0;sockets.add(this);setImmediate(()=>{if(this.readyState===0){this.readyState=1;this.onopen?.()}})}deliver(m){const data=JSON.stringify(m);rx+=Buffer.byteLength(data);setImmediate(()=>{if(this.readyState===1)this.onmessage?.({data})})}send(raw){tx+=Buffer.byteLength(raw);const m=JSON.parse(raw);if(m.event==='phx_join'||m.event==='heartbeat'){if(m.event==='phx_join')this.topics.add(m.topic);this.deliver({event:'phx_reply',topic:m.topic,ref:m.ref,payload:{status:'ok'}})}else if(m.event==='broadcast'){for(const w of sockets)if(w!==this&&w.topics.has(m.topic))w.deliver({event:'broadcast',topic:m.topic,payload:m.payload})}}close(){this.readyState=3;sockets.delete(this)}}}}
function client(Socket,index){
 const document=dom(),store=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
 let raf=null;const timers=new Set(),ctx={document,performance,crypto:crypto.webcrypto,TextEncoder,TextDecoder,URL,URLSearchParams,Blob,WebSocket:Socket,localStorage:store(),sessionStorage:store(),location:{search:'',protocol:'https:',host:'test.invalid',reload:noop},navigator:{hardwareConcurrency:1},innerWidth:480,innerHeight:700,devicePixelRatio:1,matchMedia:()=>({matches:false,addEventListener:noop}),addEventListener:noop,removeEventListener:noop,requestAnimationFrame:f=>{raf=f;return 1},cancelAnimationFrame:noop,setTimeout:(f,d,...a)=>{const t=setTimeout(f,d,...a);timers.add(t);return t},clearTimeout, setInterval:(f,d)=>{const t=setInterval(f,d);timers.add(t);return t},clearInterval,Audio:class{play(){return Promise.resolve()}pause(){}addEventListener(){}load(){}},Image:class{},console:{log:noop,warn:(...x)=>errors.push('client '+index+' '+x.join(' ')),error:(...x)=>errors.push('client '+index+' '+x.join(' '))},confirm:()=>false,alert:noop,fetch:()=>Promise.reject(Error('Account fetch disabled in QA'))};
 ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);const run=(code)=>vm.runInContext(code,ctx,{filename:'qa-client-'+index+'.js'});
 vm.runInContext(source,ctx,{filename:file});
 // Actual game world, transport, codec and presentation math; no canvas drawing or audio.
 run('draw=()=>{}; soundEnabled=false; musicMuted=true;'); 
 const timer=setInterval(()=>{try{raf?.(performance.now())}catch(e){errors.push('client '+index+' '+e.stack);clearInterval(timer)}},1000/60);timers.add(timer);
 return{run,document,dispose(){try{run('Online.stop()')}catch{}for(const t of timers){clearInterval(t);clearTimeout(t)}}}
}
async function until(f,timeout=12000){const end=performance.now()+timeout;while(performance.now()<end){if(errors.length)throw Error(errors[0]);if(f())return;await sleep(50)}throw Error('timeout')}
async function scenario(n){
 const relay=mockRelay(),Socket=live?WebSocket:relay.Socket,all=[];let report;
 try{
 for(let i=0;i<=n;i++)all.push(client(Socket,i));const [host,...guests]=all;
 const el=(p,id)=>p.document.getElementById(id);
 el(host,'onlineMode').value='dedicated-liverace';el(host,'onlineDifficulty').value='3';el(host,'onlineHost').click();const code=el(host,'onlineCode').value;
 for(const g of guests){el(g,'onlineCode').value=code;el(g,'onlineJoin').click();await sleep(live?150:5)}
 await until(()=>host.run('Online.diagnostics().roster.length')===n,live?20000:8000);
 el(host,'onlineBots').value=String(bots);el(host,'onlineBots').onchange();el(host,'onlineStart').click();
 await until(()=>all.every(p=>p.run('Online.active&&state==="play"&&PlayerManager.players.length')===n+bots),live?20000:12000);
 all.forEach(p=>p.run('Perf.start()'));
 const lag=monitorEventLoopDelay({resolution:20});lag.enable();const start=performance.now();let tick=0;
 const inputs=setInterval(()=>{try{tick++;for(let i=0;i<guests.length;i++){const g=guests[i],phase=(tick+(pattern==='sync'?0:i*3))%20;g.run('Online.control("left",'+(phase<5)+');Online.control("right",'+(phase>=10&&phase<15)+');Online.control("jump",'+(phase%10<4)+');Online.control("defend",'+(phase===8||phase===18)+')')}}catch(e){errors.push(e.stack)}},100);
 await sleep(duration*1000);clearInterval(inputs);lag.disable();const elapsed=(performance.now()-start)/1000;
 const records=all.map(p=>JSON.parse(p.run('JSON.stringify({meta:Online.diagnostics(),seconds:NetTrace.buckets,unacked:NetTrace.edgeTimes.size})')));
 const hostSecs=records[0].seconds.filter(s=>s.state?.active&&s.state?.state==='play');const rate=(secs,k)=>secs.reduce((a,s)=>a+(s.packets[k]?.bytes||0),0)*8/elapsed/1e6;
 const allEvents=records.reduce((a,r)=>a+r.seconds.reduce((b,s)=>b+Object.values(s.packets).reduce((c,p)=>c+p.count,0),0),0);
 const hostSends=records[0].seconds.reduce((a,s)=>a+Object.entries(s.packets).filter(([k])=>k.startsWith('tx:')).reduce((b,[,p])=>b+p.count,0),0);
 report={pattern,allObservedWireEventsPerSec:allEvents/elapsed,hostSendEventsPerSec:hostSends/elapsed,transport:live?'live':'local in-memory mock',humans:n,bots,total:n+bots,seconds:elapsed,hostSimHz:hostSecs.map(s=>s.state.simHz),hostTxMbps:rate(hostSecs,'tx:snapshot')+rate(hostSecs,'tx:motion'),eventLoopP95Ms:lag.percentile(95)/1e6,client:records.slice(1).map(r=>({slot:r.meta.slot,active:r.meta.active,snapshots:r.seconds.reduce((a,s)=>a+(s.packets['rx:snapshot']?.count||0),0),motion:r.seconds.reduce((a,s)=>a+(s.packets['rx:motion']?.count||0),0),rtt:r.seconds.map(s=>s.metrics.rttMs?.max).filter(Number.isFinite),unacked:r.unacked,sequenceGaps:r.seconds.reduce((a,s)=>a+(s.metrics.motionSequenceGap?.sum||0)+(s.metrics.snapshotSequenceGap?.sum||0),0),jumpAckMaxMs:Math.max(0,...r.seconds.map(s=>s.metrics.jumpAckMs?.max||0)),maxLocalResidualPx:Math.max(0,...r.seconds.map(s=>s.metrics.localPredictionResidualPx?.max||0))})),errors:[...errors]};
 assert(records.every(r=>r.meta.active),'participant disconnected');assert(report.client.every(r=>r.snapshots>0),'missing snapshot delivery');assert(!errors.length,errors.join('\n'));return report;
 }finally{for(const p of all)p.dispose()}
}
(async()=>{for(const n of counts){errors.length=0;const r=await scenario(n);console.log(JSON.stringify(r));}})().catch(e=>{console.error(e.stack);process.exit(1)});
