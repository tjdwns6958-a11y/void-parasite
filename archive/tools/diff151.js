const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const W=ms=>p.waitForTimeout(ms),S=(f,a)=>p.evaluate(f,a);const st=()=>S(()=>{const s=GAME.scene.scenes[0];return {ttl:!!s.ttO,df:!!s.dfO,bs:!!s.bsO,paused:!!s.paused,easy:VPS.ST.easy}});
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game151.html');await W(4500);await p.mouse.click(400,246);await W(700);console.log('시작 →',JSON.stringify(await st()));await p.screenshot({path:'audit/diff.png'});
await p.mouse.click(305,180);await W(800);console.log('쉬움 →',JSON.stringify(await st()));
await p.mouse.click(400,338);await W(700);await p.mouse.click(400,338);await W(1200);console.log('설명 끝 →',JSON.stringify(await st()));
await p.reload();await W(4500);await p.mouse.click(400,246);await W(900);console.log('다시 켜서 시작 →',JSON.stringify(await st()));
console.log(errs);await b.close()})();
