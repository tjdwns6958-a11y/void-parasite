 // ---------- 배경음 (v150: 화음 진행 + 아르페지오로 작곡된 반복 곡) ----------
 // prog: 근음(root, MIDI) 기준 반음 화음들 · bars: 화음 하나가 몇 마디 · arp: 마디별 8분음표 8칸(화음 음 번호, null=쉼) · beat: 1 중간 보스, 2 최종 보스
 const MOD={
  z1:{bpm:66,root:50,bars:2,lp:560,prog:[[0,3,7,14],[-4,0,3,7],[-2,2,5,12],[-5,-2,2,5]],arp:[[0,2,1,3,2,1,3,2],[0,2,1,3,4,3,2,1]],rest:.14,v:.12,dec:1.6,bell:1,drip:1},
  z2:{bpm:58,root:52,bars:2,lp:900,prog:[[0,3,7,14],[5,9,12,19],[3,7,10,15],[-2,2,5,9]],arp:[[0,null,2,null,1,3,null,2],[0,null,3,null,2,4,null,1]],rest:.1,v:.11,dec:2.1,bell:1,drip:1},
  mb:{bpm:112,root:48,bars:1,lp:700,prog:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],arp:[[0,1,2,1,0,1,2,3]],rest:.05,v:.05,dec:.45,beat:1},
  boss:{bpm:124,root:47,bars:1,lp:600,prog:[[0,3,7],[1,5,8],[0,3,7],[-2,2,5]],arp:[[0,2,1,2,0,2,3,2]],rest:.04,v:.05,dec:.4,beat:2},
  end:{bpm:72,root:48,bars:2,lp:1500,prog:[[0,4,7,14],[-3,0,4,7],[5,9,12,16],[7,11,14,19]],arp:[[0,1,2,3,2,1,2,3],[0,2,1,3,4,3,2,1]],rest:.06,v:.12,dec:1.7,bell:1},
  over:null,
 };
 const hz=m=>440*Math.pow(2,(m-69)/12);
 const ctone=(ch,i)=>ch[i%ch.length]+12*Math.floor(i/ch.length);
 let padN=[];
 function padStop(t){padN.forEach(v=>{try{v.g.gain.setTargetAtTime(0,t,.6);v.o.stop(t+3);v.l.stop(t+3)}catch(e){}});padN=[]}
 function padStart(M,t){const ch=M.prog[0];[0,1,2].forEach(i=>{for(const det of[-7,7]){const o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type=i?'triangle':'sawtooth';o.frequency.value=hz(M.root-12+ctone(ch,i));o.detune.value=det;f.type='lowpass';f.frequency.value=M.lp;f.Q.value=.8;l.frequency.value=.05+i*.03;lg.gain.value=M.lp*.4;l.connect(lg);lg.connect(f.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((i?.038:.045)*(M.beat?.7:1),t+3);o.connect(f);f.connect(g);g.connect(MB);const r=A.createGain();r.gain.value=.3;g.connect(r);r.connect(RV);o.start(t);l.start(t);padN.push({o,g,l,i})}})}
 function padTo(M,ch,t){padN.forEach(v=>{try{v.o.frequency.setTargetAtTime(hz(M.root-12+ctone(ch,v.i)),t,.35)}catch(e){}})}
 function sched(){if(!A||A.state!='running')return;
  if(want!==mode){const t=A.currentTime;padStop(t);mode=want;const M=MOD[mode];if(M){padStart(M,t+.2);nextT=t+.3;step=0}}
  const M=MOD[mode];if(!M)return;const sp=60/M.bpm/2,spb=8*M.bars;
  while(nextT<A.currentTime+.25){const t=nextT,k=kit(A,MB,RV,NZ),s8=step%8,bi=Math.floor(step/8)%M.bars,ci=Math.floor(step/spb)%M.prog.length,ch=M.prog[ci];
   if(step%spb==0){padTo(M,ch,t);if(M.bell)k.tone('sine',hz(M.root+24+ctone(ch,ch.length-1)),0,t,2.4,.05,{rv:1,at:.004})}
   if(M.beat){ // 북 · 스네어 · 하이햇 · 베이스(화음 근음을 따라감)
    if(s8%2==0)k.tone('sine',110,42,t,.18,.55);
    if(M.beat==2&&s8==7)k.tone('sine',110,42,t,.14,.35);
    if(s8==2||s8==6)k.hiss(t,.12,M.beat==2?.22:.16,'bandpass',1800,900,{q:.9});
    if(s8%2==1)k.hiss(t,.04,.08,'highpass',7000,7000);
    k.tone('sawtooth',hz(M.root-24+ch[0]+(s8==3||s8==7?12:0)),0,t,sp*.9,.09,{lp:420,lp2:180});
   }
   const pat=M.arp[bi%M.arp.length],ti=pat[s8];
   if(ti!=null&&Math.random()>M.rest){const v=M.v*(s8==0?1.15:s8%2?.75:.95);k.tone('triangle',hz(M.root+12+ctone(ch,ti)),0,t,M.dec,v,{rv:.9,at:.006})}
   if(M.drip&&Math.random()<.03)k.tone('sine',R(1300,1900),R(2400,3200),t,.08,.035,{rv:1,sw:.04});
   nextT+=sp;step++;if(step%8==0)bar++}}
