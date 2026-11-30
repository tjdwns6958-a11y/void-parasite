const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const ctx=await b.newContext({viewport:{width:800,height:360},deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const W=ms=>p.waitForTimeout(ms);const S=(f,a)=>p.evaluate(f,a);
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game143.html');await W(1200);await p.screenshot({path:'audit/t0.png'});await W(2500);await p.screenshot({path:'audit/t1.png'});
await p.mouse.click(400,310);await W(700);await p.screenshot({path:'audit/t2_settings.png'});
await p.mouse.click(500,214);await W(400);await p.mouse.click(400,298);await W(400);
await p.mouse.click(500,310);await W(700);await p.screenshot({path:'audit/t3_rec.png'});await p.mouse.click(400,306);await W(400);
await p.mouse.click(400,246);await W(1200);await p.screenshot({path:'audit/t4_after_start.png'});
const st=await S(()=>{const s=GAME.scene.scenes[0];return {bs:!!s.bsO,ttl:!!s.ttO,paused:s.paused,shk:VPS.ST.shk,seen:localStorage.getItem('vp_seen')}});console.log(JSON.stringify(st));
await p.mouse.click(400,338);await W(800);await p.mouse.click(400,338);await W(1500);await p.screenshot({path:'audit/t5_play.png'});
console.log(JSON.stringify(await S(()=>{const s=GAME.scene.scenes[0];return {bs:!!s.bsO,paused:s.paused,seen:localStorage.getItem('vp_seen')}})));
// 다시 시작(처음부터) → 제목·설명 없이 바로
await p.keyboard.press('Escape');await W(600);await p.screenshot({path:'audit/t6_pause.png'});
await S(()=>{const s=GAME.scene.scenes[0];s.paused=false;s.time.paused=false;s.scene.restart()});await W(2500);await p.screenshot({path:'audit/t7_restart.png'});
console.log(JSON.stringify(await S(()=>{const s=GAME.scene.scenes[0];return {bs:!!s.bsO,ttl:!!s.ttO,paused:s.paused}})));
// 새로 고침 → 제목, 설명은 이미 봤으니 시작하면 바로
await p.reload();await W(3500);await p.mouse.click(400,246);await W(1200);console.log(JSON.stringify(await S(()=>{const s=GAME.scene.scenes[0];return {bs:!!s.bsO,ttl:!!s.ttO,paused:s.paused}})));
console.log(errs);await b.close()})();
