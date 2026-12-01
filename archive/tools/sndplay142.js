const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game142c.html');await p.waitForTimeout(3500);await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(1500);
await p.evaluate(()=>{const s=GAME.scene.scenes[0];const r=s.lv.rooms.find(r=>r!==s.lv.start&&r.en.length>=2);s.enter(r);});
for(let i=0;i<40;i++){await p.evaluate(()=>{const s=GAME.scene.scenes[0];const m=s.cur.en.find(e=>e.on&&e.spr&&!e.gone);if(m){s.pl.body.reset(m.x-20,m.y);s.ang=0;if(s.bcd<=0)s.bite()}});await p.waitForTimeout(150)}
await p.keyboard.press('r');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=GAME.scene.scenes[0];s.inv=0;s.hurt(5,'시험');s.gainXp(500);s.feed()});await p.waitForTimeout(3000);
console.log(await p.evaluate(()=>JSON.stringify(window.__sc)+' '+VPS.ctx.state+' '+VPS.mode),errs);await b.close()})();
