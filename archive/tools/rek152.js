const {chromium}=require('playwright');const GF=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});
await p.goto('file:///home/claude/play/'+GF);await p.waitForTimeout(4000);await p.mouse.click(400,338);await p.waitForTimeout(700);await p.mouse.click(400,338);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=0;G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&!r.vt);a.en=[{k:'rek',x:400,y:180,hp:60,lv:2,on:1,st:'under',skn:.2,hg:78}];a.food=[];s.enter(a);s.pl.body.reset(400,200);const m=s.cur.en[0];m.st='warn';m.tm=.1;m.hg=78;
 const notes=[];const od=s.dtx.bind(s);s.dtx=(x,y,t,c)=>{if(/배불러/.test(t))notes.push([Math.round(T),m.st,m.rest,Math.round(m.hg)]);return od(x,y,t,c)};
 const L=[];for(let i=0;i<400;i++){s.inv=0;s.pl.body.reset(400,200);STEP(1);if(i%10==0)L.push(m.st+(m.rest?'R':'')+Math.round(m.hg))}return {L:L.join(' '),notes}});
console.log(GF,JSON.stringify(r),errs);await b.close()})();
