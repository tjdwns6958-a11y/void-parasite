// 생태계 관찰(화면 밖 시뮬레이션): 플레이어는 시작 방 구석에 가만히(무적), MIN분 동안 모든 방의 개체 수를 1분마다 기록. 사용: node tools/test/ecosim.js [게임 파일=index.html] [시드=1] [구역 1|2=1] [분=10]
const {chromium}=require('playwright');const GF=process.argv[2]||'index.html',SEED=+process.argv[3]||1,Z=+process.argv[4]||1,MIN=+process.argv[5]||10;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));p.on('console',m=>{if(m.type()=='error')errs.push(m.text().slice(0,160))});
await p.addInitScript(sd=>{window.__vpNoTree=1;window.__vpNoSave=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SEED);
await p.goto('file://'+require('path').resolve(GF));await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(800);
const out=await p.evaluate(([Z,MIN])=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();let T=performance.now();s.tweens.getDelta=function(){return 16.667*this.timeScale};
 const step=n=>{for(let i=0;i<n;i++){T+=16.667;G.scene.update(T,16.667)}};if(Z==2){s.nextZone();step(300)}
 s.enter(s.lv.start);s.pl.body.reset(60,70);step(10);
 const cnt=()=>{const R={s:0,l:0,c:0,h:0,kha:0,rek:0,lmp:0,gna:0,khaHg:[]};for(const a of s.lv.rooms){for(const f of a.food)if(f.on)R[f.t]=(R[f.t]||0)+1;for(const e of a.en)if(e.on){const k=e.k||'kha';R[k]=(R[k]||0)+1;if(!e.k)R.khaHg.push(Math.round(e.hg??70))}}R.khaHg=R.khaHg.length?Math.round(R.khaHg.reduce((a,b)=>a+b,0)/R.khaHg.length):null;return R};
 const tl=[];for(let mi=0;mi<=MIN;mi++){if(mi)for(let k=0;k<60;k++){s.pl.body.reset(60,70);s.pl.setVelocity(0,0);step(60)}const c=cnt();tl.push([mi,c.s,c.l,c.c,c.h,c.kha,c.khaHg,c.rek,c.lmp,c.gna])}
 return {tl,off:s.ecoSt,seen:Object.keys(s.ecoSeen||{}),onN:s.ecoN||0,vpErr:window.__vpErrN||0}},[Z,MIN]);
console.log(JSON.stringify({seed:SEED,z:Z,...out,errs:errs.slice(0,4)}));await b.close()})();
