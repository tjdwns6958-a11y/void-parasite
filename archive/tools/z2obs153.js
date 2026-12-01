const {chromium}=require('playwright');const GF=process.argv[2],SD=+process.argv[3]||7,SEC=+process.argv[4]||40;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await p.addInitScript(sd=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1;window.__vpNoTree=1;let a=sd*7919;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SD);
await p.goto('file:///home/claude/play/'+GF);await p.waitForFunction(()=>window.GAME&&GAME.scene.scenes[0]&&GAME.scene.scenes[0].pl,null,{timeout:30000});await p.waitForTimeout(1200);await p.mouse.click(400,338);await p.waitForTimeout(400);await p.mouse.click(400,338);await p.waitForTimeout(600);
await p.evaluate(()=>{const s=GAME.scene.scenes[0];s.inv=1e9;s.hurt=()=>{};s.nextZone()});await p.waitForTimeout(6000);
const r=await p.evaluate(([SEC,RT])=>{const G=GAME,s=G.scene.scenes[0];if(s.hint)s.hint.destroy();s.inv=1e9;s.hurt=()=>{};G.loop.sleep();s.tweens.getDelta=function(){return 16.667*this.timeScale};let T=performance.now();const STEP=n=>{for(let i=0;i<n;i++){T+=16.667;G.step(T,16.667)}};
 const ev=[];const on=s.ecoNote.bind(s);s.ecoNote=(a,b,...r)=>{ev.push(a+'>'+b);return on(a,b,...r)};
 const out={zi:s.zi,rooms:s.lv.rooms.map(r=>r.tr+':'+r.en.filter(e=>e.k=='lsp').length).join(' ')};
 for(const t of RT.split(',')){const a=s.lv.rooms.find(r=>r.tr==t&&r!==s.lv.start);if(!a)continue;ev.length=0;s.enter(a);s.pl.body.reset(40,320);STEP(2);const st={};
  for(let i=0;i<SEC*60;i++){s.pl.body.reset(40,320);s.pl.setVelocity(0,0);STEP(1);if(i%60==0)for(const m of s.cur.en)if(m.on&&['spn','wd','qn','lsp'].includes(m.k)){const k=m.k+':'+m.st;st[k]=(st[k]||0)+1}}
  const c={};ev.forEach(e=>c[e]=(c[e]||0)+1);out[t+(a.el?'*':'')]={ev:c,st,lsp:s.cur.en.filter(e=>e.on&&e.k=='lsp').length,fs:s.cur.food.filter(f=>f.on&&f.t=='s').length,vpErr:window.__vpErrN||0}}
 return out},[SEC,process.env.RT||'coral,watch,brood']);
console.log(JSON.stringify(r,null,0));console.log(errs);await b.close()})();
