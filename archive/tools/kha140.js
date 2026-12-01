const {chromium}=require('playwright');const GF=process.argv[2]||'game140.html';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()=='error')errs.push(m.text().slice(0,200))});
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=2024;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const r0=await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=0;G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}};
 const R=s.lv.rooms.filter(r=>r!==s.lv.start&&r.en.filter(e=>!e.k).length>=2&&r.obs.length>6);const a=R[0]||s.lv.rooms[1];a.en=a.en.filter(e=>!e.k);s.enter(a);s.pl.body.reset(400,330);STEP(4);window.__H0=s.en;
 return s.cur.en.map(m=>m.st+(m.hid?'(숨음)':'')+'@'+Math.round(m.x)+','+Math.round(m.y))});
console.log('입장',JSON.stringify(r0));await p.screenshot({path:'k140_enter.png'});
const L=[];let shot=0;
for(let i=0;i<70;i++){const st=await p.evaluate(()=>{const s=GAME.scene.getScene('G');const t=s.cur.en.filter(m=>m.on&&!m.k).sort((a,b)=>Math.hypot(a.x-s.pl.x,a.y-s.pl.y)-Math.hypot(b.x-s.pl.x,b.y-s.pl.y))[0];if(t){const dx=t.x-s.pl.x,dy=t.y-s.pl.y,d=Math.hypot(dx,dy);const k=s.k;k.LEFT.isDown=dx<-8;k.RIGHT.isDown=dx>8;k.UP.isDown=dy<-8;k.DOWN.isDown=dy>8}STEP(6);
  return {en:Math.round(s.en),sl:+(s.slow||0).toFixed(2),ks:s.cur.en.filter(m=>m.on&&!m.k).map(m=>m.st+(m.hid?'*':'')+':'+Math.round(Math.hypot(m.x-s.pl.x,m.y-s.pl.y)))}});
 L.push(st);if(['ambush','sting','claw'].some(x=>JSON.stringify(st.ks).includes(x))&&shot<6){await p.screenshot({path:`k140_atk${shot++}.png`})}}
for(const [i,x] of L.entries())if(i%5==0||JSON.stringify(x.ks).match(/ambush|sting/))console.log(i,JSON.stringify(x));
console.log('errs',errs,'vpErr',await p.evaluate(()=>window.__vpErrN||0));await b.close()})();
