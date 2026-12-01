const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.addInitScript(()=>{window.__vpZ=1;window.__vpNoSave=1});
await p.goto('file:///home/claude/play/game142.html');await p.waitForTimeout(3000);
const names=await p.evaluate(()=>Object.keys(VPS.FX));
const out={};
for(const n of names){const r=await p.evaluate(async n=>{const sr=44100,dur=n=='molt'||n=='over'||n=='boss'||n=='revive'?3.2:1.4,A=new OfflineAudioContext(2,sr*dur,sr);const cp=A.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=4;cp.attack.value=.004;cp.release.value=.2;const M=A.createGain();M.gain.value=.8*.9;M.connect(cp);cp.connect(A.destination);const RV=A.createConvolver();RV.buffer=VPS.irBuf(A,2.6,3.2);const rg=A.createGain();rg.gain.value=.55;RV.connect(rg);rg.connect(cp);
 VPS.FX[n](VPS.kit(A,M,RV,VPS.noiseBuf(A)),.02);const buf=await A.startRendering();const L=buf.getChannelData(0),R=buf.getChannelData(1);let pk=0,ss=0;const i16=new Int16Array(L.length*2);for(let i=0;i<L.length;i++){pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));ss+=L[i]*L[i];i16[2*i]=Math.max(-1,Math.min(1,L[i]))*32767;i16[2*i+1]=Math.max(-1,Math.min(1,R[i]))*32767}
 let bin='';const u8=new Uint8Array(i16.buffer);for(let i=0;i<u8.length;i+=8192)bin+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return {pk,rms:Math.sqrt(ss/L.length),b64:btoa(bin)}},n);
 fs.writeFileSync('snd/'+n+'.raw',Buffer.from(r.b64,'base64'));out[n]=[+(20*Math.log10(r.pk)).toFixed(1),+(20*Math.log10(r.rms+1e-9)).toFixed(1)]}
console.log(JSON.stringify(out));
// 실제 재생 경로: 소리 켜기 후 게임 진행 중 오류 없는지 + 배경음 모드
await p.mouse.click(400,338);await p.waitForTimeout(800);await p.mouse.click(400,338);await p.waitForTimeout(2500);
const st=await p.evaluate(async()=>{VPS.unlock();await new Promise(r=>setTimeout(r,800));const s=GAME.scene.scenes[0];const r1=[VPS.ctx&&VPS.ctx.state,VPS.mode];s.bite();s.gainXp(9999);await new Promise(r=>setTimeout(r,1500));return r1.concat([VPS.mode])});
console.log(st,errs);await b.close()})();
