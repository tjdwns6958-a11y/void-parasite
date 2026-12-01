const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1});
await p.goto('file:///home/claude/play/game150.html');await p.waitForTimeout(3000);await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(1000);
const b64=await p.evaluate(async()=>{VPS.unlock();const A=VPS.ctx,dst=A.createMediaStreamDestination();VPS._mst().connect(dst);const rec=new MediaRecorder(dst.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:96000});const ch=[];rec.ondataavailable=e=>ch.push(e.data);
 const sm=VPS.setMode;VPS.setMode=()=>{};rec.start();
 for(const [m,ms] of [['z1',22000],['z2',14000],['mb',12000],['boss',12000],['end',14000]]){sm(m);await new Promise(r=>setTimeout(r,ms))}
 rec.stop();await new Promise(r=>rec.onstop=r);const bl=new Blob(ch);const ab=await bl.arrayBuffer();let s='';const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)});
fs.writeFileSync('music150.webm',Buffer.from(b64,'base64'));console.log(errs);await b.close()})();
