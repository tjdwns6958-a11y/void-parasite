const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=31;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/game140.html');await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const info=await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=0;s.hurt0=s.hurt;G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}};
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&r.obs.filter(o=>o[2]==0).length>=4)||s.lv.rooms[1];a.en=[{st:'idle',t:0,cd:0,hit:0,on:1,avz:1,x:400,y:180,hp:40,hg:60,skn:.1}];a.food=[];s.enter(a);
 const m=s.cur.en[0];m.v140=1;const h=s.khaSpot(m);m.x=h.x;m.y=h.y;m.hs=h;m.st='hide';m.rr=h.a;s.khaHide(m,1);m.tm=99;window.__m=m;
 const a2=h.a+Math.PI*0+.0;s.pl.body.reset(h.x+Math.cos(h.a)*170,h.y+Math.sin(h.a)*170);STEP(30);return {h,pl:[s.pl.x,s.pl.y]}});
const L=[];for(let i=0;i<46;i++){const st=await p.evaluate(()=>{const s=GAME.scene.getScene('G'),m=__m;const dx=m.x-s.pl.x,dy=m.y-s.pl.y,d=Math.hypot(dx,dy);const k=s.k;const go=m.st=='hide'&&d>40;k.LEFT.isDown=go&&dx<-6;k.RIGHT.isDown=go&&dx>6;k.UP.isDown=go&&dy<-6;k.DOWN.isDown=go&&dy>6;STEP(3);return m.st+(m.hid?'*':'')+':'+Math.round(d)+':'+Math.round(s.en)});L.push(st);
 await p.screenshot({path:`ka_${String(i).padStart(2,'0')}.png`})}
console.log(JSON.stringify(info),L.join(' '),errs);await b.close()})();
