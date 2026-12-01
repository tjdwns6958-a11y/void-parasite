const {chromium}=require('playwright');const GF=process.argv[2],SD=+process.argv[3]||7,RI=+process.argv[4]||0;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.addInitScript(sd=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;window.__vpNoTree=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SD);
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.scenes[0]&&GAME.scene.scenes[0].pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const r=await p.evaluate(RI=>{const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 const rooms=s.lv.rooms.filter(r=>r.en.some(e=>e.k=='gna'));const a=rooms[RI%rooms.length];s.enter(a);s.pl.body.reset(400,290);STEP(2);const H={};
 for(let k=0;k<300;k++){for(let i=0;i<6;i++){s.pl.body.reset(400,290);s.pl.setVelocity(0,0);STEP(1)}
  s.cur.en.filter(e=>e.on&&e.k=='gna').forEach((m,j)=>{const h=H[j]||(H[j]={still:0,maxStill:0,flips:0,lf:null,lx:m.x,ly:m.y,eats:0,lst:''});const mv=Math.hypot(m.x-h.lx,m.y-h.ly);h.lx=m.x;h.ly=m.y;
   if(m.tg&&m.st!='eat'&&mv<.5){h.still+=.1;h.maxStill=Math.max(h.maxStill,h.still)}else h.still=0;const f=m.spr.flipY?1:0;if(h.lf!==null&&f!==h.lf)h.flips++;h.lf=f;if(m.st=='eat'&&h.lst!='eat')h.eats++;h.lst=m.st})}
 return {room:a.tr,gna:Object.values(H).map(h=>({maxStill:+h.maxStill.toFixed(1),flips:h.flips,eats:h.eats}))}},RI);
console.log(GF,SD,RI,JSON.stringify(r),errs);await b.close()})();
