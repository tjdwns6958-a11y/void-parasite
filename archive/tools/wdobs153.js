const {chromium}=require('playwright');const GF=process.argv[2],SD=+process.argv[3]||7,SEC=+process.argv[4]||60;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(sd=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;window.__vpNoTree=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SD);
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.scenes[0]&&GAME.scene.scenes[0].pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(()=>{const s=GAME.scene.scenes[0];s.inv=1e9;s.hurt=()=>{};s.nextZone()});await p.waitForTimeout(6000);
const r=await p.evaluate(SEC=>{const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 const ev=[];const on=s.ecoNote.bind(s);s.ecoNote=(a,b,...r)=>{ev.push(Math.round(T/1000)+':'+a+'>'+b);return on(a,b,...r)};
 const a=s.lv.rooms.find(r=>r.tr=='watch'&&r.el);s.enter(a);const m=s.cur.en.find(e=>e.k=='wd');const PX=m.x<400?760:40,PY=m.y<180?320:40;s.pl.body.reset(PX,PY);STEP(2);const L=[];
 for(let i=0;i<SEC*60;i++){s.pl.body.reset(PX,PY);s.pl.setVelocity(0,0);STEP(1);if(i%120==0){const fr=s.cur.food.filter(f=>f.on&&f.t=='l').map(f=>Math.round(Math.hypot(f.x-m.x,f.y-m.y))+'/'+(s.los(m.x,m.y,f.x,f.y)?'v':'x'));const ks=s.cur.en.filter(e=>e.on&&!e.k).map(e=>Math.round(Math.hypot(e.x-m.x,e.y-m.y))+(e.hid?'h':'')+(s.los(m.x,m.y,e.x,e.y)?'v':'x'));L.push(m.st+' d'+Math.round(Math.hypot(PX-m.x,PY-m.y))+' fr['+fr+'] kha['+ks+'] lit'+s.lit)}}
 return {L,ev}},SEC);
console.log(r.L.join('\n'));console.log(r.ev,errs);await b.close()})();
