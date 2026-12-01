const {chromium}=require('playwright');const GF=process.argv[2]||'game.html',OUT=process.argv[3]||'tour';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(()=>{window.__vpNoTree=1;window.__vpNoSave=1;window.__vpZ=1;let a=777;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.getScene('G')&&GAME.scene.getScene('G').pl,null,{timeout:30000});await p.waitForTimeout(1500);
await p.mouse.click(400,338);await p.waitForTimeout(500);await p.mouse.click(400,338);await p.waitForTimeout(800);
const S=(f,a)=>p.evaluate(f,a);
await S(()=>{const s=GAME.scene.getScene('G');if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};GAME.loop.sleep();window.__T=performance.now();window.STEP=n=>{for(let i=0;i<n;i++){__T+=16.667;GAME.step(__T,16.667)}}});
const shot=async n=>{await S(()=>STEP(40));await p.screenshot({path:`${OUT}/${n}.png`})};
for(const z of [1,2]){
 if(z==2)await S(()=>{const s=GAME.scene.getScene('G');s.nextZone();STEP(400)});
 const types=await S(()=>{const s=GAME.scene.getScene('G');const seen={};return s.lv.rooms.map((r,i)=>[i,r.tr||'plain']).filter(([i,t])=>{if(seen[t])return false;seen[t]=1;return true})});
 for(const [i,t] of types){await S(i=>{const s=GAME.scene.getScene('G');s.enter(s.lv.rooms[i]);s.pl.body.reset(400,300);s.pl.setVelocity(0,0)},i);await shot(`z${z}_${t}`)}}
for(const k of ['p','c','v']){await S(k=>{const s=GAME.scene.getScene('G');s.plv=9;s.lin={p:k=='p'?3:1,c:k=='c'?3:1,v:k=='v'?3:0};s.recalc();s.mqStart(k);s.mbEnter();STEP(600)},k);await shot(`mb_${k}`);await S(()=>{const s=GAME.scene.getScene('G');STEP(900)});await shot(`mb_${k}_b`)}
await S(()=>{const s=GAME.scene.getScene('G');s.plv=12;s.bossStart();STEP(900)});await shot('sw_1');await S(()=>STEP(1500));await shot('sw_2');
console.log('errs',errs);await b.close()})();
