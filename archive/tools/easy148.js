const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});const W=ms=>p.waitForTimeout(ms),S=(f,a)=>p.evaluate(f,a);
await p.goto('file:///home/claude/play/game148.html');await W(4000);await p.mouse.click(400,338);await W(800);await p.mouse.click(400,338);await W(1500);
const d0=await S(()=>{const s=GAME.scene.scenes[0];s.inv=0;const e0=s.en;s.hurt(10,'시험');return e0-s.en});
await S(()=>GAME.scene.scenes[0].setOpen());await W(400);await p.mouse.click(432,244);await W(400);await p.screenshot({path:'audit/easy_set.png'});await S(()=>GAME.scene.scenes[0].setClose());
const d1=await S(()=>{const s=GAME.scene.scenes[0];s.inv=0;const e0=s.en;s.hurt(10,'시험');return e0-s.en});
await S(()=>{const s=GAME.scene.scenes[0];s.en=0});await W(2500);await p.screenshot({path:'audit/easy_over.png'});
console.log('보통 피해',d0,'쉬움 피해',d1,await S(()=>VPS.ST.easy),errs);await b.close()})();
