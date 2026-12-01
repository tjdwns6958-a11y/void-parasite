const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});
for(const v of [0,1])for(const z of [1,2]){const p=await b.newPage({viewport:{width:800,height:360}});
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=77;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto(`file:///home/claude/play/g141_${v}.html`);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(z=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();let T=performance.now();const st=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};if(z==2){s.nextZone();st(300)}
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&!r.tr)||s.lv.start;s.enter(a);s.pl.body.reset(400,300);st(40)},z);
await p.screenshot({path:`fc_${v}_z${z}.png`});await p.close()}await b.close()})();
