const {chromium}=require('playwright');const GF=process.argv[2]||'game137.html',TAG=process.argv[3]||'n';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:3});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=321;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}};
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&!r.en.some(e=>e.k=='rek'||!e.k))||s.lv.rooms[2];a.en=[];a.food=[];const T=['cry','res','moss','mush','peb',0];
 for(let i=0;i<6;i++)a.food.push({t:'s',x:250+i*60,y:200,p:0,on:1,c:-1,r:-1,cr:T[i],tex:['f_s','f_s2','f_s3'][i%3]});s.enter(a);s.pl.body.reset(400,330);STEP(10);
 for(const f of s.cur.food){f.go=1;f.tm=99;f.hd=0}});
for(let i=0;i<24;i++){await p.evaluate(()=>{const s=GAME.scene.getScene('G');for(const f of s.cur.food){f.go=1;f.tm=99;f.hd=0;f.y=200}s.pl.body.reset(400,340);STEP(2)});await p.screenshot({path:`mw_${TAG}_${String(i).padStart(2,'0')}.png`,clip:{x:220,y:170,width:380,height:60}})}
console.log(errs);await b.close()})();
