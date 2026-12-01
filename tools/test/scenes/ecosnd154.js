const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;let a=7*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html')+'');await p.waitForTimeout(4000);await p.mouse.click(400,338);await p.waitForTimeout(600);await p.mouse.click(400,338);await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{VPS.unlock();await new Promise(r=>setTimeout(r,500));const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 const out={};const run=(name,fn,sec)=>{window.__sc={};fn();for(let i=0;i<sec*60;i++){s.pl.body.reset(400,180);s.pl.setVelocity(0,0);STEP(1)}out[name]=JSON.stringify(window.__sc)};
 for(const t of['mine','brood','flow'])run(t,()=>{const a=s.lv.rooms.find(r=>r.tr==t&&r!==s.lv.start);if(a)s.enter(a)},25);
 s.nextZone();for(let i=0;i<300;i++){T+=16.667;G.step(T,16.667)}
 for(const t of['coral','watch'])run(t,()=>{const a=s.lv.rooms.find(r=>r.tr==t&&r.el);if(a)s.enter(a)},25);
 return out});
console.log(r,errs);await b.close()})();
