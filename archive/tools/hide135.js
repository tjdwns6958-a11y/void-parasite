const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=4040;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/game135.html');await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();let T=performance.now();const ST=n=>{for(let i=0;i<n;i++){T+=16.667;G.scene.update(T,16.667)}};
 const a=s.lv.rooms.filter(r=>r!==s.lv.start&&r.en.some(e=>e.k=='gna')&&r.obs.some(o=>o[2]==0))[0];a.en=a.en.filter(e=>e.k=='gna');s.enter(a);ST(10);const m=s.cur.en.find(e=>e.k=='gna'&&e.on);
 s.pl.body.reset(m.x+60,m.y);ST(1);const th=s.threat(m.x,m.y,140,m,1),rk=th&&s.nearCover(m,th,0);const src=s.gnaAI.toString();
 const out=[];for(let i=0;i<120;i++){s.pl.body.reset(s.pl.x+(m.x-s.pl.x)*.02,s.pl.y+(m.y-s.pl.y)*.02);ST(2);if(i%10==0)out.push([m.st,Math.round(Math.hypot(m.x-s.pl.x,m.y-s.pl.y)),Math.round(Math.hypot(m.x-rk[0],m.y-rk[1])),m.spr.alpha.toFixed(2),m.spr.depth])}
 const back=[];for(let i=0;i<14;i++){s.pl.body.reset(700,320);ST(12);back.push(m.st)}return {rk,out,back}});
console.log(JSON.stringify(r));await b.close()})();
