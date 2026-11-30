// ===================== v142 소리: 외부 파일 없이 WebAudio로 합성 =====================
// 효과음(VPS.sfx) · 배경음(VPS.mode) · 동굴 울림(합성 잔향) · 음량 설정(localStorage 'vp_snd')
const VPS=(()=>{
 let A=null,MST=null,MB=null,SB=null,RV=null,NZ=null,mode='',want='z1',tick=null,nextT=0,step=0,duck=1,bar=0;
 const ST=Object.assign({m:.6,s:.8,mute:0},(()=>{try{return JSON.parse(localStorage.getItem('vp_snd')||'{}')}catch(e){return {}}})());
 const save=()=>{try{localStorage.setItem('vp_snd',JSON.stringify(ST))}catch(e){}};
 const last={};
 // ---------- 공통 재료 ----------
 function noiseBuf(a){const n=a.sampleRate*1.5|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
 function irBuf(a,sec,dec){const n=a.sampleRate*sec|0,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++){const t=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-t,dec)*(i<a.sampleRate*.012?i/(a.sampleRate*.012):1)}}return b}
 // 소리 하나를 만드는 데 필요한 것 묶음 (실제 재생과 시험용 오프라인 렌더 모두 같은 함수 사용)
 function kit(a,out,rv,nz){
  const env=(g,t,v,at,dur)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur)};
  const tone=(type,f0,f1,t,dur,v,o={})=>{const s=a.createOscillator(),g=a.createGain();s.type=type;s.frequency.setValueAtTime(f0,t);if(f1&&f1!=f0)s.frequency.exponentialRampToValueAtTime(f1,t+(o.sw||dur));if(o.det)s.detune.value=o.det;env(g,t,v,o.at||.004,dur);let n=s;if(o.lp){const f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp2)f.frequency.exponentialRampToValueAtTime(o.lp2,t+dur);f.Q.value=o.q||.7;s.connect(f);n=f}n.connect(g);g.connect(out);if(o.rv&&rv){const r=a.createGain();r.gain.value=o.rv;g.connect(r);r.connect(rv)}s.start(t);s.stop(t+dur+.05);return g};
  const hiss=(t,dur,v,ft,f0,f1,o={})=>{const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=nz;s.loop=true;f.type=ft;f.frequency.setValueAtTime(f0,t);if(f1&&f1!=f0)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=o.q||1;env(g,t,v,o.at||.003,dur);s.connect(f);f.connect(g);g.connect(out);if(o.rv&&rv){const r=a.createGain();r.gain.value=o.rv;g.connect(r);r.connect(rv)}s.start(t,Math.random()*.8);s.stop(t+dur+.05);return g};
  return {tone,hiss};
 }
 const R=(a,b)=>a+Math.random()*(b-a);
 // ---------- 효과음 목록 ----------
 const FX={
  bite:(k,t)=>{k.hiss(t,.07,.5,'bandpass',2400,800,{q:1.4});k.tone('triangle',260*R(.94,1.06),110,t,.06,.36)},
  slam:(k,t)=>{k.hiss(t,.16,.34,'lowpass',1400,300,{q:.9});k.tone('sine',150,48,t,.2,.5,{rv:.25})},
  orb:(k,t)=>{k.tone('sine',520,980,t,.16,.26,{rv:.4});k.tone('triangle',780,1470,t+.02,.14,.11,{rv:.4})},
  hit:(k,t)=>{const p=R(.9,1.12);k.tone('sine',170*p,62*p,t,.1,.5);k.hiss(t,.05,.3,'lowpass',2200,700,{q:.8});k.tone('square',95*p,70*p,t,.04,.06,{lp:900})},
  kill:(k,t)=>{const p=R(.92,1.08);k.hiss(t,.22,.32,'bandpass',1100*p,260,{q:1.2,rv:.25});k.tone('sine',300*p,70,t,.22,.42);k.tone('triangle',1250*p,1900*p,t+.05,.16,.07,{rv:.6});k.tone('triangle',1680*p,2500*p,t+.1,.14,.05,{rv:.6})},
  hurt:(k,t)=>{k.tone('sine',130,48,t,.22,.6);k.hiss(t,.14,.3,'lowpass',900,220,{q:.8});k.tone('square',196,180,t,.12,.07,{lp:1400});k.tone('square',208,190,t,.12,.07,{lp:1400})},
  miss:(k,t)=>{k.hiss(t,.12,.16,'highpass',3200,1300,{q:.7})},
  dash:(k,t)=>{k.hiss(t,.2,.6,'bandpass',420,2600,{q:1.1,at:.03})},
  eat:(k,t)=>{k.tone('sine',330,170,t,.09,.32);k.tone('sine',280,140,t+.1,.1,.3);k.hiss(t,.04,.12,'lowpass',1600,600)},
  feast:(k,t)=>{k.tone('sine',300,150,t,.1,.34);k.tone('sine',250,120,t+.11,.12,.32);k.tone('triangle',660,990,t+.2,.16,.1,{rv:.5})},
  lvup:(k,t)=>{[0,4,7,12].forEach((n,i)=>k.tone('triangle',440*Math.pow(2,n/12),0,t+i*.07,.28,.16,{rv:.5}));k.hiss(t+.2,.3,.05,'highpass',6000,9000,{rv:.5})},
  molt:(k,t)=>{const s=k.tone('sawtooth',110,220,t,1.3,.14,{lp:260,lp2:3200,at:.4,sw:1.2,rv:.5});[0,7,12,16].forEach((n,i)=>{k.tone('sawtooth',220*Math.pow(2,n/12),0,t+.5,1.6,.05,{lp:1800,at:.3,det:i*6-9,rv:.7})});[0,1,2,3,4].forEach(i=>k.tone('triangle',1320*Math.pow(2,[0,3,7,10,12][i]/12),0,t+1.1+i*.06,.4,.06,{rv:.8}))},
  shoot:(k,t)=>{k.tone('triangle',900*R(.9,1.1),380,t,.09,.09,{rv:.2})},
  rumble:(k,t)=>{k.hiss(t,.5,.32,'lowpass',260,90,{q:.7,at:.06});k.tone('sine',62,40,t,.5,.3,{at:.05})},
  room:(k,t)=>{k.hiss(t,.4,.06,'lowpass',500,1400,{at:.12,rv:.4})},
  boss:(k,t)=>{k.tone('sine',55,38,t,1.6,.6,{at:.02,rv:.6});k.hiss(t,.9,.26,'lowpass',400,80,{rv:.6});k.tone('sawtooth',110,165,t+.3,1.2,.07,{lp:300,lp2:1600,at:.5,rv:.6})},
  over:(k,t)=>{[[0,0],[3,.38],[7,.76],[-12,1.2]].forEach(([n,d])=>k.tone('triangle',294*Math.pow(2,n/12),0,t+d,1.2,.16,{rv:.8,at:.02}))},
  ui:(k,t)=>{k.tone('triangle',1400,1100,t,.04,.17)},
  drip:(k,t)=>{const f=R(1100,1700);k.tone('sine',f,f*1.9,t,.09,.07,{rv:.9,sw:.05})},
  revive:(k,t)=>{k.tone('sawtooth',90,360,t,.9,.12,{lp:300,lp2:2500,at:.2,rv:.6});[0,4,7,11,14].forEach((n,i)=>k.tone('triangle',523*Math.pow(2,n/12),0,t+.4+i*.08,.6,.07,{rv:.8}))},
 };
 const GAP={hit:.045,kill:.06,shoot:.07,eat:.08,ui:.05,drip:.3,miss:.1,bite:.05,room:.3,rumble:.25};
 // ---------- 오디오 그래프 ----------
 function init(){if(A)return A;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  A=new C();const cp=A.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=4;cp.attack.value=.004;cp.release.value=.2;
  MST=A.createGain();MST.connect(cp);cp.connect(A.destination);MB=A.createGain();SB=A.createGain();MB.connect(MST);SB.connect(MST);
  RV=A.createConvolver();RV.buffer=irBuf(A,2.6,3.2);const rg=A.createGain();rg.gain.value=.55;RV.connect(rg);rg.connect(MST);NZ=noiseBuf(A);apply();
  document.addEventListener('visibilitychange',()=>{if(!A)return;if(document.hidden)A.suspend();else if(ST.unlocked)A.resume()});
  tick=setInterval(sched,90);return A}
 function apply(){if(!A)return;const t=A.currentTime;MST.gain.setTargetAtTime(ST.mute?0:1,t,.05);SB.gain.setTargetAtTime(ST.s*.9,t,.05);MB.gain.setTargetAtTime(ST.m*.42*duck,t,.3)}
 function unlock(){init();if(!A)return;ST.unlocked=1;if(A.state!='running')A.resume()}
 ['pointerdown','touchstart','keydown'].forEach(e=>window.addEventListener(e,unlock,{passive:true}));
 function sfx(n,o={}){if(!A||A.state!='running'||ST.mute||!FX[n])return;const t=A.currentTime,g=GAP[n]||.02;if(last[n]&&t-last[n]<g)return;last[n]=t;
  let out=SB;if(o.v!=null&&o.v!=1){out=A.createGain();out.gain.value=o.v;out.connect(SB)}
  try{FX[n](kit(A,out,RV,NZ),t+(o.d||0))}catch(e){}}
 // ---------- 배경음 ----------
 // 음계(반음): 1구역 D 단조 5음 · 2구역 E 도리안 · 중간 보스 C 단조 · 최종 보스 B 프리지안 · 엔딩 C 장조
 const MOD={
  z1:{bpm:68,root:50,sc:[0,3,5,7,10],pad:[0,7,12],pl:.34,lp:520},
  z2:{bpm:60,root:52,sc:[0,2,3,7,9],pad:[0,7,14],pl:.3,lp:900},
  mb:{bpm:112,root:48,sc:[0,3,5,7,8,10],pad:[0,7],pl:.2,lp:700,beat:1},
  boss:{bpm:124,root:47,sc:[0,1,3,5,7,8],pad:[0,1,7],pl:.18,lp:600,beat:2},
  end:{bpm:76,root:48,sc:[0,2,4,7,9,11],pad:[0,4,7,14],pl:.5,lp:1400},
  over:null,
 };
 const hz=m=>440*Math.pow(2,(m-69)/12);
 let padN=[];
 function padStop(t){padN.forEach(([o,g])=>{try{g.gain.setTargetAtTime(0,t,.6);o.stop(t+3)}catch(e){}});padN=[]}
 function padStart(M,t){const k=kit(A,MB,RV,NZ);M.pad.forEach((n,i)=>{for(const det of[-7,7]){const o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type=i?'triangle':'sawtooth';o.frequency.value=hz(M.root-12+n);o.detune.value=det;f.type='lowpass';f.frequency.value=M.lp;f.Q.value=.8;l.frequency.value=.05+i*.03;lg.gain.value=M.lp*.4;l.connect(lg);lg.connect(f.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((i?.05:.07)*(M.beat?.7:1),t+3);o.connect(f);f.connect(g);g.connect(MB);const r=A.createGain();r.gain.value=.3;g.connect(r);r.connect(RV);o.start(t);l.start(t);padN.push([o,g],[l,lg])}})}
 function sched(){if(!A||A.state!='running')return;
  if(want!==mode){const t=A.currentTime;padStop(t);mode=want;const M=MOD[mode];if(M){padStart(M,t+.2);nextT=t+.3;step=0}}
  const M=MOD[mode];if(!M)return;const sp=60/M.bpm/2;
  while(nextT<A.currentTime+.25){const t=nextT,k=kit(A,MB,RV,NZ),b=step%8;
   if(M.beat){ // 북·베이스
    if(b%2==0)k.tone('sine',110,42,t,.18,.55);
    if(M.beat==2&&(b==3||b==7))k.hiss(t,.12,.2,'bandpass',1800,900,{q:.9});
    if(b%2==1)k.hiss(t,.04,.08,'highpass',7000,7000);
    const bn=[0,0,3,0,5,3,7,5][(b+(bar%2)*2)%8];k.tone('sawtooth',hz(M.root-24+(M.beat==2&&bar%4==3?1:0)+bn*(b%4==0?0:1)),0,t,sp*.9,.09,{lp:420,lp2:180});
   }
   if(Math.random()<M.pl*(b%2?0.5:1)){const n=M.sc[Math.random()*M.sc.length|0]+12*(Math.random()<.35?1:0);k.tone('triangle',hz(M.root+12+n),0,t,M.beat?.5:1.6,M.beat?.05:.09,{rv:.9,at:.006})}
   if(!M.beat&&Math.random()<.04)k.tone('sine',R(1300,1900),R(2400,3200),t,.08,.035,{rv:1,sw:.04});
   nextT+=sp;step++;if(step%8==0)bar++}}
 function setMode(m){if(MOD[m]!==undefined)want=m}
 function setDuck(d){if(d!==duck){duck=d;apply()}}
 return {sfx,setMode,setDuck,unlock,apply,ST,save,FX,kit,noiseBuf,irBuf,_mst:()=>MST,get ctx(){return A},get mode(){return mode}};
})();
window.VPS=VPS;
