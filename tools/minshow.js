const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});
for(const gf of ['game132.html','game133.html'])for(const z of [1,2]){const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=31;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/'+gf);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(z=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const st=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 if(z==2){s.nextZone();st(300)}const a=s.lv.rooms.find(r=>r!==s.lv.start&&!r.tr)||s.lv.rooms.find(r=>r!==s.lv.start);a.en=[];a.food=[];s.enter(a);s.pl.body.reset(400,345);
 s.children.list.filter(o=>o.depth>=2&&o.depth<12&&o.type=='Image'&&o.texture&&/^(tree|wtree|rkc)/.test(o.texture.key)).forEach(o=>o.setVisible(false));
 const P=[[100,120],[190,120],[280,120],[370,120],[100,250],[190,250],[280,250],[370,250]];P.forEach(([x,y],i)=>s.minSmall(x,y,i*3+1,i%3,3));s.minBig(520,170,4);s.minBig(680,270,7);st(60)},z);
await p.screenshot({path:`minshow_${gf.slice(4,7)}_z${z}.png`});await p.close()}
await b.close()})();
