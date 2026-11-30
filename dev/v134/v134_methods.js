
 // ===================== v134 맵·인터페이스: 처음 봐도 알 수 있게 =====================
 // ① 통로: 바깥을 가리키는 바닥 화살표(맥박) + 그 너머 방 이름(가 본 방=종류, 안 가 본 방=?, 출구=출구)
 // ② 처음 들어간 방: 방 이름 밑에 사는 것 한 줄  ③ 먹이·사체·결정에 처음 다가가면 한 번 설명
 v134Room(a){if(this.boss||this.mbOn||!a||!this.lv||!this.lv.at)return;const D={N:[-1,0],S:[1,0],W:[0,-1],E:[0,1]},P={N:[400,48,0,-1],S:[400,314,0,1],W:[48,180,-1,0],E:[752,180,1,0]};
  for(const k in D){if(!a.d||!a.d[k]||(a.ct&&a.ct[k]&&a.ct[k]!='cave'))continue;const b=this.lv.at(a.r+D[k][0],a.c+D[k][1]);if(!b)continue;const[x,y,dx,dy]=P[k],g=this.add.graphics().setDepth(.9);this.dec.push(g);
   for(let i=0;i<3;i++){const cx=x+dx*i*10,cy=y+dy*i*10,px=-dy,py=dx;g.lineStyle(5,0x0b0814,.35);g.beginPath();g.moveTo(cx-px*9-dx*5,cy-py*9-dy*5);g.lineTo(cx,cy);g.lineTo(cx+px*9-dx*5,cy+py*9-dy*5);g.strokePath();g.lineStyle(2.5,0xe8ecff,.85-i*.2);g.beginPath();g.moveTo(cx-px*9-dx*5,cy-py*9-dy*5);g.lineTo(cx,cy);g.lineTo(cx+px*9-dx*5,cy+py*9-dy*5);g.strokePath()}
   this.tweens.add({targets:g,alpha:{from:.35,to:1},duration:1100,yoyo:true,repeat:-1,ease:'Sine.inOut'});
   const nm=b===this.lv.exit&&b.seen?'출구':b.seen?(b.tr&&TR[b.tr]?TR[b.tr][0]:'방'):'?',lx=k=='N'||k=='S'?x+52:k=='W'?x+16:x-16,ly=k=='N'||k=='S'?y:y-34;
   const t=this.add.text(lx,ly,nm,ST({fontSize:'10px',color:nm=='?'?'#a89fd0':nm=='출구'?'#ff9ac0':'#e0d8ff',backgroundColor:'#0b0814aa',padding:{x:4,y:1}})).setOrigin(.5).setDepth(46).setAlpha(.9);this.dec.push(t)}
  if(!a.v134){a.v134=1;const N={kha:'낫그늘',rek:'땅울음',gna:'유생',lmp:'칠성장어',spn:'가시 산호충',wd:'감시자',qn:'산호 여왕',vdl:'보이드링',lsp:'빛 포자'},C={};
   for(const e of a.en)if(e.on){const k=e.k||'kha';if(N[k])C[N[k]]=(C[N[k]]||0)+1}const F={l:'개구리',s:'진드기',c:'결정'};for(const f of a.food)if(f.on&&F[f.t])C[F[f.t]]=(C[F[f.t]]||0)+1;
   const parts=Object.entries(C).map(([n,c])=>n+' '+c);if(parts.length&&a!==this.lv.start){const t=this.add.text(400,48,parts.join(' · '),ST({fontSize:'10px',color:'#c8c0e8',backgroundColor:'#0b0814cc',padding:{x:6,y:2}})).setOrigin(.5).setDepth(61).setAlpha(0);this.dec.push(t);this.tweens.add({targets:t,alpha:1,duration:300,hold:2600,yoyo:true,onComplete:()=>t.destroy()})}}}
 v134U(dt){if(this.boss||this.mbOn||this.over||this.cine||!this.cur)return;this.v134c=(this.v134c||0)-dt;if(this.v134c>0)return;this.v134c=.25;const T=this.v134T||(this.v134T={}),p=this.pl,touch=this.sys.game.device.input.touch;
  const tip=(f,k,txt)=>{T[k]=1;const t=this.add.text(f.spr.x,f.spr.y-22,txt,ST({fontSize:'10px',color:'#e8e0ff',backgroundColor:'#0b0814dd',padding:{x:6,y:3}})).setOrigin(.5,1).setDepth(95).setAlpha(0);this.dec.push(t);this.tweens.add({targets:t,alpha:1,duration:250,hold:3200,yoyo:true,onComplete:()=>t.destroy()})};
  for(const f of this.cur.food){if(!f.on||!f.spr)continue;const d=Math.hypot(f.spr.x-p.x,f.spr.y-p.y);if(d>70)continue;
   if((f.t=='s'||f.t=='l')&&!T.food){tip(f,'food',touch?'먹이 — 섭취 버튼을 누르고 있으면 먹는다':'먹이 — W를 누르고 있으면 먹는다');return}
   if(f.t=='h'&&!T.h){tip(f,'h','사체 — 먹으면 회복 · 두면 균사가 덮어 분해한다');return}
   if(f.t=='c'&&!T.c){tip(f,'c','결정 — 무기물(갑각 재료) · 섭취로 먹는다');return}}}
