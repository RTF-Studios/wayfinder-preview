const fs=require('fs'),vm=require('vm'),assert=require('assert'),s=fs.readFileSync(process.argv[2]||'HoHoOhNo-v1.92.html','utf8');
const ctx={Math,Number,Map,Set,Array,onlineActive:()=>ctx.online,online:true,Online:{ghost:false},raceMode:true,sessions:new Map(),playerSerial:0,activeId:'player-1',skin:0,equipped:{},heroLoadout:{},Collection:{snapshot:()=>Array.from({length:6},()=>({char:0,color:0}))},Emotes:{selected:()=>0},W:624,STREAM_FALL:2.9,rand:()=>.35,boxes:[],cameraOffsets:new Map(),box:(x,y,w,h,speed)=>({x,y,w,h,speed}),WorldManager:{identify:(kind,b)=>Object.assign(b,{id:kind+ctx.boxes.length})},supportAt:b=>b.y,giftPolys:b=>b,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),lastRouteY:0,streamX:0,fallLimit:0,cam:0,roomMode:'liverace',roomRoster:[],roomBots:0,roomCpuCap:8,ghostRoom:()=>false,modeFamily:m=>m,isHuman:p=>Number(p.id.slice(7))<=ctx.humans,humans:1};
vm.createContext(ctx);
const run=x=>vm.runInContext(x,ctx);
function extract(name){let i=s.indexOf('function '+name+'('),j=s.indexOf('{',s.indexOf(')',i)),n=1,k=j;while(n&&++k<s.length){if(s[k]==='{')n++;if(s[k]==='}')n--;}return s.slice(i,k+1);}
run(s.slice(s.indexOf('const playerSession='),s.indexOf('const LAUNCH_ROW_GAP')).split('\n').slice(0,0).join('')); // actual core declaration
run(s.slice(s.indexOf('const playerSession='),s.indexOf('const PlayerManager='))+s.slice(s.indexOf('const PlayerManager='),s.indexOf('\n};',s.indexOf('const PlayerManager='))+3));
run('const LAUNCH_ROW_GAP=220;'+['staggeredLaunchLayout','setupStaggeredLaunch','validRoomSlot','validRosterSize','botBounds','pack','unpack','randomCostume','distinguishCpuCostumes'].map(extract).join('\n'));
run(s.match(/const maxHumans=.*?;\nconst canStartRoom=.*?;/s)[0]);
for(const n of [3,4,5,8,16,24,32]){
 ctx.boxes=[];run('PlayerManager.reset();setupStaggeredLaunch('+n+');distinguishCpuCostumes()');
 assert.equal(run('PlayerManager.players.length'),n);
 assert.equal(ctx.boxes.length,n);
 assert.equal(run('new Set(PlayerManager.players.map(p=>p.id)).size'),n);
 assert(run('PlayerManager.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.equipment.collection.every(x=>Number.isInteger(x.char)))'));
 assert.equal(new Set(ctx.boxes.map(b=>b.x+','+b.y)).size,n);
 assert(run('PlayerManager.players.every(p=>boxes.includes(p.ground))'));
 const result=run('globalThis.letRoot=pack({players:[...sessions.values()],boxes},true);JSON.stringify(letRoot).length');
 assert(run('unpack(letRoot).players.length==='+n+'&&unpack(letRoot).players.every(q=>q.player.ground.id)'));
 assert(run('validRosterSize('+n+','+n+',"liverace")'));
 console.log(n,'players / graph bytes',result);
}
assert.throws(()=>run('PlayerManager.create()'));
assert(run('validRoomSlot("player-32",32)&&!validRoomSlot("player-33",32)&&!validRoomSlot("player-16",4)'));
assert(run('!validRosterSize(5,5,"arena")&&!validRosterSize(32,31,"liverace")'));
assert(run('maxHumans()===32&&botBounds(1)[1]===8&&botBounds(32)[1]===0'));
ctx.roomRoster=[{id:'a'}];ctx.roomBots=31;assert(run('canStartRoom()'));
ctx.roomMode='arena';assert(run('maxHumans()===4&&!canStartRoom()&&botBounds(1)[1]===2'));
ctx.raceMode=false;run('PlayerManager.reset();PlayerManager.create();PlayerManager.create();PlayerManager.create()');assert.throws(()=>run('PlayerManager.create()'));
console.log('PASS: unique slots/start platforms, actual player manager, skin overflow, codec, 32 cap, bot bounds and non-Cutthroat cap');
ctx.raceMode=true;ctx.roomMode='liverace';ctx.Online.ghost=false;ctx.state='play';ctx.clock=100;ctx.combatPauseUntil=1000;ctx.performance={now:()=>100};ctx.NetTrace={active:false};ctx.GRAPPLE={latchScale:.25};ctx.FOCUS={hold:9};ctx.humans=2;
run(['realTimeOnline','largeLiveMatch','focusTick','easedFocusScale','reactionTicks','cpuCharge','chargePower','snapshotSessions'].map(extract).join('\n')+'\nlet focusScale=1,focusFrom=1,focusGoal=1,focusEaseAge=0;');
for(const n of [8,9,16,32]){
 ctx.boxes=[];run('PlayerManager.reset();setupStaggeredLaunch('+n+')');assert.equal(run('largeLiveMatch()'),n>8);assert.equal(run('focusTick()'),1);assert.equal(run('easedFocusScale(0)'),1);assert.equal(run('reactionTicks(PlayerManager.players[2],6)'),24);
 run('for(const q of sessions.values()){q.cpuPlan={b:q.player.ground};q.cpuFailedRoutes=new Map([[q.player.ground,{until:500}]]);q.jumpPlans=42;}');
 assert.equal(run('snapshotSessions().some(q=>!!q.cpuPlan)'),n<=8);
 assert(run('globalThis.scoped=unpack(pack({players:snapshotSessions(),boxes},true));scoped.players.every(q=>scoped.boxes.includes(q.player.ground))'));
}
ctx.roomCpuCap=4;assert(run('botBounds(1)[1]===4&&botBounds(30)[1]===2'));ctx.roomCpuCap=31;assert(run('botBounds(1)[1]===31&&botBounds(32)[1]===0'));
for(let i=0;i<3000;i++){const p={x:Math.random()*624,y:Math.random()*2000,ground:{speed:Math.random()*6-3},stamina:100,reserve:50},b={x:Math.random()*624,y:p.y-Math.random()*600,half:15+Math.random()*100,speed:Math.random()*6-3};ctx.p=p;ctx.b=b;ctx.t={margin:30+Math.random()*30};const a=run('cpuCharge(p,b,t)');ctx.online=false;const expected=run('cpuCharge(p,b,t)');ctx.online=true;assert.equal(a,expected);}
console.log('PASS: large match real-time scale and all shared online real-time, CPU route snapshot projection preserves shared references, host CPU caps, 3000 equivalent charge searches');
Object.assign(ctx,{H:700,goal:-4500,config:{height:4500},finishCelebrating:()=>false,isSurvivalClimb:()=>true,active:true,matchMode:'liverace',roundTotal:16,cam:0});
run(['scopedLive','interestView','interestCamera','interestScope','liteRows','liteSession','playerVisible'].map(extract).join('\n')+'\nconst distantMeters=new Map();let distantAt=-Infinity;');
ctx.boxes=[];run('PlayerManager.reset();setupStaggeredLaunch(16);globalThis.owner=PlayerManager.players.reduce((a,b)=>a.y<b.y?a:b);globalThis.focus=owner;globalThis.scope=interestScope(owner,owner,undefined);');
assert(run('scope.ids.size<16&&scope.ids.has(owner.id)'));
assert(run('Math.max(...PlayerManager.players.map(p=>p.y))-Math.min(...PlayerManager.players.map(p=>p.y))===2170'));
const sizes=run('globalThis.graph=pack({players:snapshotSessions(scope.ids),boxes:boxes.filter(scope.near)},true);globalThis.lite=liteRows(scope.ids,1000);[JSON.stringify(graph).length+JSON.stringify(lite).length,JSON.stringify(pack({players:snapshotSessions(),boxes},true)).length,scope.ids.size,lite.length]');
assert(sizes[0]<sizes[1]);assert.equal(sizes[2]+sizes[3],16);
assert(run('lite.every(row=>{const q=liteSession(row,{goal,W});return q.player.remoteLite&&!playerVisible(q.player)&&!scope.ids.has(q.player.id)})'));
assert(run('unpack(graph).players.every(q=>q.player.ground&&q.player.ground.id)'));
run('globalThis.far=PlayerManager.players.find(p=>!scope.ids.has(p.id));owner.grappleLink=far.grappleLink={att:owner,vic:far};globalThis.linked=interestScope(owner,owner,undefined);');
assert(run('linked.ids.has(far.id)&&linked.ids.has(owner.id)'));
assert(run('(()=>{const data=unpack(pack({players:snapshotSessions(linked.ids),boxes:boxes.filter(linked.near)},true));const a=data.players.find(q=>q.player.id===owner.id).player,b=data.players.find(q=>q.player.id===far.id).player;return a.grappleLink.vic===b&&b.grappleLink.att===a})()'));
run('owner.grappleLink=far.grappleLink=null;far.y=scope.camera+H*1.5+50;');
assert(run('!interestScope(owner,owner,undefined).ids.has(far.id)&&interestScope(owner,owner,undefined,new Set([far.id])).ids.has(far.id)'));
run('far.y=scope.camera+H*1.5+H*.25+1;');assert(run('!interestScope(owner,owner,undefined,new Set([far.id])).ids.has(far.id)'));
assert(run('(()=>{const before=liteRows(new Set(),1200).find(r=>r[0]===far.id);far.y+=500;const same=liteRows(new Set(),1249).find(r=>r[0]===far.id);far.eliminated=true;const updated=liteRows(new Set(),1251).find(r=>r[0]===far.id);return before[1]===same[1]&&updated[1]!==before[1]&&(updated[2]&1)})()'));
console.log('PASS interest area, hysteresis, distant meters 4Hz, grapples retain shared refs, 16 slot spread, reduced test graph',sizes);
ctx.online=false;assert.equal(run('focusTick()'),0);assert.equal(run('easedFocusScale(0)'),0);ctx.online=true;
Object.assign(ctx,{role:'host',peer:'guest-b',match:'match-16',roundHumans:3,roomPeers:new Map([['guest-a',{ack:2,frame:12}],['guest-b',{ack:3,frame:15}]]),playerSlot:w=>w==='guest-a'?'player-2':'player-3',climbFirst:()=>true,refreshClimbEpoch:()=>{},blockedPrediction:()=>false,wasBlocked:false,authorityEpoch:0,remoteMotion:null,spectatorSpeed:1,stage:3,peak:0,fallLimit:4000,gifts:0,giftTotal:0,gold:[],cookies:[],supplyBalloons:[],bombWaves:[],survivalDeadline:null,duelWinner:null,ThemeManager:{current:{id:'christmas'}},arenaHearts:[],abilityDrops:[],abilityShots:[],frostShots:[],caltrops:[],privateGems:[],eventEffects:[],climbRegens:[],arenaTimeLeft:0,arenaWinner:null,arenaEndReason:null,shake:0,starRebirth:null,starAt:-Infinity,arenaCeremony:null,seed:1,levelSeed:1,liveMode:()=>true,snapshotSeq:0,motionSeq:0,bytes:0,stats:{maxBytes:0},sharedScopeFrame:false,lastSend:0,lastFull:0,lastMotion:0,lastMotionClock:-1,simHz:60,sounds:[],pickupEvents:[],now:()=>1000,ws:{bufferedAmount:0},motionCount:0,NetTrace:{active:false,metric:()=>{}},quant:v=>Math.round((Number.isFinite(v)?v:0)*100)/100,packets:[],targeted:(e,p,w)=>ctx.packets.push({e,p,w}),broadcast:(e,p)=>ctx.packets.push({e,p,w:'all'}),predictionHold:()=>''});
run(s.slice(s.indexOf(' function snapshot(){if(!active'),s.indexOf(' function readSnapshot'))+['motionPacket','motionMark'].map(extract).join('\n'));
ctx.detailTopic=w=>w;ctx.detailChannels=new Map([['guest-a',{ready:true}],['guest-b',{ready:true}]]);for(const p of ctx.roomPeers.values())p.detailReady=true;ctx.boxes=[];run('PlayerManager.reset();setupStaggeredLaunch(16);const p2=sessions.get("player-2").player,p3=sessions.get("player-3").player;p2.y=-362;p3.y=1808;');
run('snapshot()');assert.equal(ctx.packets.length,2);for(const {e,p,w} of ctx.packets){assert.equal(e,'snapshot');assert.equal(p.n,1);assert.equal(p.to,w);const decoded=run('unpack')(p.data);assert(decoded.players.some(q=>q.player.id===ctx.playerSlot(w)));assert.equal(decoded.players.length+p.lite.length,16);assert(p.lite.length>0);}
const firstSnapshot=ctx.packets[0].p;ctx.packets=[];ctx.clock++;run('motionPacket()');assert.equal(ctx.packets.length,2);for(const {e,p,w} of ctx.packets){assert.equal(e,'motion');assert.equal(p.base,1);assert.equal(p.to,w);assert(p.players.length<16);assert(p.players.some(r=>r[0]===ctx.playerSlot(w)));}
ctx.packets=[];run('for(const p of PlayerManager.players)p.y=0;snapshot()');assert(ctx.packets.length===1&&ctx.packets[0].w==='all');const crowdedSnapshot=ctx.packets[0].p;ctx.packets=[];ctx.clock++;run('motionPacket()');assert(ctx.packets.length===1&&ctx.packets[0].w==='all');
console.log('PASS actual snapshot + motion builders: isolated recipients, consistent base sequence, all-player standings, crowded fallback');
ctx.packets=[];ctx.roomPeers.get('guest-b').detailReady=false;run('sessions.get("player-3").player.y=1808;snapshot()');assert(ctx.packets.length===1&&ctx.packets[0].w==='all');console.log('PASS safe common stream fallback if a detail channel is unavailable');
Object.assign(ctx,{role:'guest',own:()=>'player-2',lastPerf:null,seenSnapshot:0,finishLocalAt:new Map(),remoteSamples:new Map(),remoteLastDraw:new Map(),combatVisuals:new Map(),pose:new Map(),document:{getElementById:()=>({style:{setProperty:()=>{}}})},BIOMES:{christmas:{}},enhancedMotion:()=>true,receivePickups:()=>{},liveReconcile:()=>{},frameSeq:15,edges:[],launch:null,seenSound:0,decodeMs:0,roundBounty:0,sparks:[],starAt:0,STAR_TELEPORT_AT:0,soundCue:()=>{},NetTrace:{active:false,metric:()=>{},ack:()=>{},correction:()=>{}}});
run(extract('readSnapshot'));run('readSnapshot')(Object.assign({ack:2,heldAck:12},firstSnapshot));assert.equal(run('sessions.size'),16);assert(run('!sessions.get("player-2").player.remoteLite'));assert.equal(run('PlayerManager.players.filter(p=>p.remoteLite).length'),firstSnapshot.lite.length);ctx.seenSnapshot=1;run('readSnapshot')(Object.assign({ack:2,heldAck:12},crowdedSnapshot));assert(run('PlayerManager.players.every(p=>!p.remoteLite)'));
console.log('PASS guest actual readSnapshot merges lite rows, preserves own detailed state, and restores all detailed players on reentry');
