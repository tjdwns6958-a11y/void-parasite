const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game142.html');await p.waitForTimeout(3000);await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{VPS.unlock();const A=VPS.ctx,an=A.createAnalyser();an.fftSize=2048;VPS._mst().connect(an);const d=new Float32Array(2048);const res={};
 const sm=VPS.setMode;VPS.setMode=()=>{};for(const m of['z1','z2','mb','boss','end']){sm(m);await new Promise(r=>setTimeout(r,1200));let pk=0,ss=0,n=0;const t0=performance.now();while(performance.now()-t0<6000){an.getFloatTimeDomainData(d);for(const v of d){pk=Math.max(pk,Math.abs(v));ss+=v*v;n++}await new Promise(r=>setTimeout(r,40))}res[m]=[+(20*Math.log10(pk)).toFixed(1),+(20*Math.log10(Math.sqrt(ss/n))).toFixed(1),VPS.mode]}
 return res});
console.log(JSON.stringify(r),errs);await b.close()})();
