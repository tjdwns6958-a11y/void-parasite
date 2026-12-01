const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=77;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/game139.html');await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(()=>{const G=GAME,s=G.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;G.step(__T,16.667)}};
 const a=s.lv.rooms.find(r=>r!==s.lv.start&&!r.en.some(e=>e.k=='rek'))||s.lv.rooms[2];a.en=[];a.food=[];
 for(let i=0;i<3;i++)a.en.push({st:'idle',t:0,cd:0,hit:0,on:1,avz:1,x:180+i*90,y:190,hp:40,skn:i/3+.1,hg:95});
 const T=['cry','res','mush','moss','peb',0];for(let i=0;i<6;i++)a.food.push({t:'s',x:500+(i%3)*80,y:150+Math.floor(i/3)*80,p:0,on:1,c:-1,r:-1,cr:T[i],tex:['f_s','f_s2','f_s3'][i%3]});
 s.enter(a);s.pl.body.reset(400,340);STEP(10)});
for(let i=0;i<24;i++){await p.evaluate(()=>{const s=GAME.scene.getScene('G');for(const m of s.cur.en){m.st='idle';m.dart=1;m.tm=.3;m.wa=0;m.hg=95}for(const f of s.cur.food){f.go=1;f.tm=99;f.hd=-Math.PI/2}s.pl.body.reset(400,345);STEP(2)});await p.screenshot({path:`kw_${String(i).padStart(2,'0')}.png`,clip:{x:120,y:90,width:640,height:180}})}
console.log(errs);await b.close()})();
