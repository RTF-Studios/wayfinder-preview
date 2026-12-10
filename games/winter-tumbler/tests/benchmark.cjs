function benchmark(html,{difficulty=1,start=0,runs=20,salt=0,maxFrames=12000}={}){
if(![1,2,3,4,5].includes(difficulty)||!Number.isInteger(runs)||runs<1||!Number.isInteger(start)||start<0)throw Error("Invalid benchmark parameters");
const s=html.split("<script>")[1]?.split("</script>")[0], marker="setup();Collection.init();openLevels();";
if(!s||!s.includes(marker))throw Error("Unsupported game bootstrap");
const stub=`const noop=()=>{};const node=new Proxy(function(){},{get(t,k){if(k==='checked')return false;if(k==='value')return '';if(k==='length')return 0;if(k===Symbol.iterator)return function*(){};if(k==='querySelectorAll')return ()=>[];if(k==='classList')return node;if(k==='getContext')return ()=>node;return node},apply(){return node},set(){return true}});const document={getElementById:()=>node,querySelector:()=>node,querySelectorAll:()=>[],createElement:()=>node,addEventListener:noop};const localStorage={getItem:()=>null,setItem:noop};const addEventListener=noop,requestAnimationFrame=noop,performance={now:()=>0};`;
return new Function("options",stub+s.slice(0,s.indexOf(marker))+`
mode=3;stage=[3,8,20,35,50][options.difficulty-1];const results=[];
for(let n=options.start;n<options.start+options.runs;n++){
clock=0;wind=0;levelSeed=(Math.imul(n+1,2654435761)^options.salt)>>>0;setup(true);
const initial=playerSession.active.ground, w=simStats.wins;let frames=0,guardFrames=0,guardStarts=0,wasGuard=false,trap=false,knock=false,landed=false,minStamina=100;
while(frames<options.maxFrames&&state==='play'){step();frames++;const p=playerSession.active,g=defending();guardFrames+=+g;guardStarts+=+(g&&!wasGuard);wasGuard=g;trap||=!!p.ground?.trap;knock||=p.knock>0;landed||=!!(p.ground&&p.ground!==initial&&!p.ground.elf);minStamina=Math.min(minStamina,p.stamina);}
results.push({index:n,seed:levelSeed,won:simStats.wins>w,timeout:state==='play',frames,guardFrames,guardStarts,trap,knock,landed,minStamina,progress:Math.max(0,Math.min(1,1-remainingMeters()/(config.height/10)))});
}return results;`)({difficulty,start,runs,salt,maxFrames});
}
function summarize(rows){const n=rows.length,sum=k=>rows.reduce((a,r)=>a+Number(r[k]),0);return {runs:n,wins:sum("won"),losses:n-sum("won")-sum("timeout"),timeouts:sum("timeout"),winRate:sum("won")/n,guarded:rows.filter(r=>r.guardFrames>0).length,guardStarts:sum("guardStarts"),trapRuns:sum("trap"),knockRuns:sum("knock"),landedRuns:sum("landed"),meanProgress:sum("progress")/n,meanFrames:sum("frames")/n};}
if(typeof module!=="undefined")module.exports={benchmark,summarize};
if(typeof require!=="undefined"&&require.main===module){const fs=require("node:fs");const [file,d="1",start="0",runs="300",salt="0"]=process.argv.slice(2);if(!file)throw Error("Usage: node benchmark.cjs GAME.html DIFFICULTY START RUNS SALT");const rows=benchmark(fs.readFileSync(file,"utf8"),{difficulty:+d,start:+start,runs:+runs,salt:+salt});console.log(JSON.stringify({summary:summarize(rows),rows},null,2));}
