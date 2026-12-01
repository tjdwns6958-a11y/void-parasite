const {chromium}=require('playwright');const GF=process.argv[2],SD=+process.argv[3]||7;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.addInitScript(sd=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;window.__vpNoTree=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SD);
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.scenes[0]&&GAME.scene.scenes[0].pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 let ev=0;const on=s.ecoNote.bind(s);s.ecoNote=(a,b,...r)=>{if(a=='lmp')ev++;return on(a,b,...r)};
 const a=s.lv.rooms.find(r=>r.vt&&r!==s.lv.start);s.enter(a);s.pl.body.reset(60,300);STEP(2);const L=[];
 for(let k=0;k<30;k++){for(let i=0;i<120;i++){s.pl.body.reset(60,300);s.pl.setVelocity(0,0);STEP(1)}const fs=s.cur.food.filter(f=>f.on&&f.t=='s').length,lm=s.cur.en.filter(e=>e.on&&e.k=='lmp');L.push((2*k+2)+'s 진드기'+fs+' 칠성 먹음'+ev+' ['+lm.map(m=>m.st[0]+Math.round(m.hg??-1)).join(',')+']')}
 return L});
console.log(GF);r.forEach((l,i)=>{if(i%2==0)console.log(l)});console.log(errs);await b.close()})();
