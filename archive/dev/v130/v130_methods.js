
 // ===================== v130 방 이름에 맞는 바닥 장식 =====================
 // 방 종류마다 바닥 위에 한 겹(깊이 0.3, 바위·연못 아래) — 둥지 이끼 · 번식지 알 · 광맥 결정 줄기 · 독 늪 진흙 · 소용돌이 물살 · 포식자 둥지 뼈와 발톱 자국 · 암흑 발광 균 · 산호 숲 모래와 산호 조각 · 감시탑 무너진 돌바닥
 ecoBg(a){const t=a.tr;if(!t||!ECOBG[t])return;const z=Math.min(2,this.zi||1),v=((a.r||0)*4+(a.c||0))%3,key='ebg_'+z+'_'+t+'_'+v;
  if(!this.textures.exists(key)){const W=400,H=180,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');let sd=(z*977+v*131+t.length*31)>>>0;
   const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};x.imageSmoothingEnabled=false;ECOBG[t](x,R,W,H,z);const tx=this.textures.addCanvas(key,cv);tx.setFilter(Phaser.Textures.FilterMode.NEAREST)}
  const im=this.add.image(0,0,key).setOrigin(0).setScale(2).setDepth(.3);this.dec.push(im);return im}
 // ===================== v130 공허 생태계 =====================
 // 먹고 먹히는 관계는 ECO 표(위)에 있다. 화면 안: 몬스터 AI가 직접 사냥·분해 / 화면 밖(다른 방): 3초마다 ecoSimRoom이 같은 관계로 돌아간다.
 ecoU(dt){this.ecoT=(this.ecoT??3)-dt;this.ecoC=(this.ecoC??.5)-dt;
  if(this.ecoC<=0){this.ecoC=.5;for(const f of this.cur.food)if(f.fuS&&(!f.on||!f.spr||!f.fuS.scene)){if(f.fuS.scene)f.fuS.destroy();f.fuS=null}}
  if(this.ecoT>0||this.boss||this.mbOn||this.over||!this.lv||!this.lv.rooms)return;this.ecoT=3;
  for(const a of this.lv.rooms)if(a!==this.cur)this.ecoSimRoom(a,3);this.ecoLive(this.cur)}
 ecoNear(x,y,ts,r){let b=null,bd=r;for(const f of this.cur.food)if(f.on&&f.spr&&ts.includes(f.t)&&!f.hm){const d=Math.hypot(f.x-x,f.y-y);if(d<bd){bd=d;b=f}}return b}
 ecoMite(f,r){let b=null,bd=r;for(const q of this.cur.food)if(q!==f&&q.on&&q.spr&&q.t=='s'&&!q.hm){const d=Math.hypot(q.x-f.x,q.y-f.y);if(d<bd){bd=d;b=q}}return b}
 ecoKey(f){return f.k?f.k:f.t=='l'?'fl':f.t=='h'?'h':f.t=='c'?'fc':'fs'}
 // 화면 안에서 누가 먹이를 먹음 (먹이는 사라지고 먹은 쪽으로 빨려 듦)
 ecoEatFood(m,f,pk){if(!f||!f.on)return;f.on=0;const s=f.spr;f.spr=null;if(f.fuS){if(f.fuS.scene)f.fuS.destroy();f.fuS=null}
  if(s&&s.scene)this.tweens.add({targets:s,x:m.x,y:m.y,scale:.2,alpha:0,duration:220,ease:'Quad.in',onComplete:()=>s.destroy()});
  for(let i=0;i<4;i++){const b=this.add.circle(f.x+(Math.random()-.5)*10,f.y+(Math.random()-.5)*8,1.6,0x9fe8c0).setDepth(12);this.tweens.add({targets:b,alpha:0,y:b.y-10,duration:380,onComplete:()=>b.destroy()})}
  this.ecoNote(pk,this.ecoKey(f),f.x,f.y)}
 // 몬스터가 몬스터를 잡아먹음 (경험치 없음, 그림·마디 정리)
 ecoKill(q){q.on=0;q.hp=0;for(const k of['spr','lvT','ring','mk','lsh'])if(q[k]){const o=q[k];q[k]=null;if(o.scene){if(k=='spr')this.tweens.add({targets:o,alpha:0,scale:.3,duration:250,onComplete:()=>o.destroy()});else o.destroy()}}
  if(q.sg){q.sg.forEach(o=>o.scene&&o.destroy());q.sg=null}if(q.aim){q.aim.forEach(o=>o.scene&&o.destroy());q.aim=null}}
 // 먹고 남은 찌꺼기(사체): 개구리·칠성장어·유생을 먹으면 35% 확률로 남음 → 균사가 분해 → 진드기
 ecoRemTex(q){return q.k=='lmp'?'lmpH':q.k=='gna'?this.skin(q,'gnac'):(q.tex||'fl1')}
 ecoRemain(a,q,onS){if(!(q.t=='l'||q.k=='lmp'||q.k=='gna')||Math.random()>=.35)return;const now=this.time.now,f={t:'h',x:q.x+(Math.random()-.5)*6,y:q.y+(Math.random()-.5)*6,p:0,on:1,c:-1,r:-1,tex:this.ecoRemTex(q),rot:Math.random()*6.283,sx:.75,sy:.6,hv:{e:4,o:2,m:0},ready:now+700,die:now+45000,eco:1};
  if(onS){f.spr=this.add.image(f.x,f.y,f.tex).setDepth(5).setTint(0x8a809a).setRotation(f.rot).setScale(f.sx,f.sy).setAlpha(0);this.tweens.add({targets:f.spr,alpha:1,duration:400})}a.food.push(f)}
 devour(m,f){if(f&&f.k){this.ecoKill(f);m.st='eat';m.tm=1.4;m.prey=null;m.hg=Math.min(100,(m.hg||0)+50);this.ecoNote('kha',f.k,f.x,f.y);this.ecoRemain(this.cur,f,1);return}
  const k=f?this.ecoKey(f):null;this.ecoDevour0(m,f);if(k){this.ecoNote('kha',k,f.x,f.y);this.ecoRemain(this.cur,f,1)}}
 rekEat(m,q){const k=this.ecoKey(q);if(q.k=='lmp'){if(q.sg){q.sg.forEach(o=>o.scene&&o.destroy());q.sg=null}}this.ecoRekEat0(m,q);if(q.k=='lmp'){q.on=0;q.hp=0}this.ecoNote('rek',k,q.x,q.y);this.ecoRemain(this.cur,q,1)}
 // 사체: 6초 뒤부터 공허 균사가 자라 덮고(버섯), 45초가 되면 분해되어 진드기가 생긴다
 ecoFu(f,t){if(!f.spr||!f.ready)return;const k=Phaser.Math.Clamp((t-(f.ready+6000))/24000,0,1);if(k<=0)return;
  if(!f.fuS||!f.fuS.scene){f.fuS=this.add.image(f.x+3,f.y-2,'mush').setDepth(5.2);this.dec.push(f.fuS)}
  f.fuS.setPosition(f.spr.x+3,f.spr.y-2).setScale(.25+.4*k).setAlpha(.35+.65*k);if(k>.3)f.spr.setAlpha(1-.45*(k-.3));
  if(k>.2&&Math.random()<.02){const b=this.add.circle(f.x+(Math.random()-.5)*14,f.y-4,1.2,0x8fe0ff,.8).setDepth(12);this.tweens.add({targets:b,y:b.y-16,alpha:0,duration:900,onComplete:()=>b.destroy()})}}
 ecoRot(f){f.on=0;const hs=f.spr;f.spr=null;if(hs)this.tweens.add({targets:hs,alpha:0,duration:600,onComplete:()=>hs.destroy()});if(f.fuS){const o=f.fuS;f.fuS=null;if(o.scene)this.tweens.add({targets:o,alpha:0,duration:900,onComplete:()=>o.destroy()})}
  const a=this.cur,ns=a.food.filter(q=>q.on&&q.t=='s').length,n=ns<(a.s0??4)+4?1+(Math.random()<.5?1:0):0;
  for(let i=0;i<n;i++){const q={t:'s',x:f.x+(Math.random()-.5)*22,y:f.y+(Math.random()-.5)*14,p:0,on:1,c:-1,r:-1};q.spr=this.add.image(q.x,q.y,this.fTex(q)).setDepth(5).setAlpha(0);this.tweens.add({targets:q.spr,alpha:1,duration:600});a.food.push(q)}
  this.ecoNote('fu','h',f.x,f.y);if(n)this.time.delayedCall(900,()=>this.ecoNote('fs','fu',f.x,f.y))}
 // 이 방(화면 안): 결정이 다시 자라고, 소용돌이에서 칠성장어가, 바위틈에서 유생이 다시 나온다
 ecoLive(a){this.ecoBase(a);const T=C.T;
  const nc=a.food.filter(f=>f.on&&f.t=='c').length;if(nc<a.c0&&Math.random()<.2){const rk=a.obs.filter(o=>o[2]==0);if(rk.length){const o=pick(rk),x=(o[0]+.5)*T+(Math.random()-.5)*44,y=(o[1]+.5)*T+(Math.random()<.5?-1:1)*26;if(x>60&&x<740&&y>60&&y<300&&!this.blk(x,y,14)){const f={t:'c',x,y,p:0,on:1,c:-1,r:-1};f.spr=this.add.image(x,y,this.fTex(f)).setDepth(5).setAlpha(0).setScale(.4);this.tweens.add({targets:f.spr,alpha:1,scale:1,duration:900});a.food.push(f)}}}
  const nl=a.en.filter(e=>e.on&&e.k=='lmp').length;if(a.vt&&nl<a.lm0&&Math.random()<.06&&!this.over){const[vx,vy]=this.vtxC(a),e={st:'swim',t:0,cd:2,hit:0,on:1,avz:1,k:'lmp',x:vx,y:vy,hp:C.LM.hp};a.en.push(e);this.mkSpr(e);this.ecoBorn(vx,vy,'칠성장어가 소용돌이에서 나왔다')}
  const ng=a.en.filter(e=>e.on&&e.k=='gna').length;if(ng<a.gn0&&Math.random()<.04&&!this.over){const rk=a.obs.filter(o=>o[2]==0);if(rk.length){const o=pick(rk),x=(o[0]+.5)*T,y=(o[1]+.5)*T+28;if(x>60&&x<740&&y>60&&y<300&&!this.blk(x,y,14)&&Math.hypot(x-this.pl.x,y-this.pl.y)>140){const e={st:'idle',t:0,cd:0,hit:0,on:1,avz:1,k:'gna',x,y,hp:C.G.hp,sz:.8};a.en.push(e);this.mkSpr(e);this.ecoBorn(x,y,'바위틈에서 유생이 깨어났다')}}}}
 ecoBorn(x,y,t){for(let i=0;i<6;i++){const b=this.add.circle(x+(Math.random()-.5)*16,y+(Math.random()-.5)*10,1.8,0x9fe8c0).setDepth(12);this.tweens.add({targets:b,alpha:0,scale:.3,duration:600,onComplete:()=>b.destroy()})}if(!this.ecoBornT||this.time.now>this.ecoBornT){this.ecoBornT=this.time.now+20000;this.dtx(x,y-16,t,'#9fe8c0')}}
 ecoBase(a){if(a.s0==null){a.s0=a.food.filter(f=>f.on&&f.t=='s').length;a.l0=a.food.filter(f=>f.on&&f.t=='l').length}if(a.c0==null)a.c0=a.food.filter(f=>f.on&&f.t=='c').length;
  if(a.lm0==null)a.lm0=a.en.filter(e=>e.k=='lmp').length;if(a.gn0==null)a.gn0=a.en.filter(e=>e.k=='gna').length}
 // 다른 방(화면 밖): 같은 먹이 관계를 3초마다 확률로 계산. 그 방에 들어가면 결과(줄어든 개구리, 배부른 낫그늘, 분해된 사체, 새 진드기)가 보인다
 ecoSimRoom(a,dt){this.ecoBase(a);const F=a.food,E=a.en,now=this.time.now,T=C.T,ST=this.ecoSt||(this.ecoSt={});
  const live=t=>F.filter(f=>f.on&&f.t==t),take=(arr)=>arr.length?arr[Math.floor(Math.random()*arr.length)]:null,ev=(p,q)=>{const k=p+'>'+q;ST[k]=(ST[k]||0)+1;const eh=a.eh||(a.eh={});eh[k]=(eh[k]||0)+1};
  const spot=()=>{for(let j=0;j<12;j++){const x=80+Math.random()*640,y=70+Math.random()*220,c=Math.floor(x/T),r=Math.floor(y/T);if(!a.obs.some(o=>Math.abs(o[0]-c)<=0&&Math.abs(o[1]-r)<=0))return[x,y]}return[400,180]};
  const addF=(t,x,y)=>F.push({t,x:Phaser.Math.Clamp(x,60,740),y:Phaser.Math.Clamp(y,60,300),p:0,on:1,c:-1,r:-1});
  // 포식자
  for(const m of E){if(!m.on)continue;
   if(!m.k){m.hg=Math.max(0,(m.hg??70)-C.E.hd*dt);if(m.hg<55&&Math.random()<.35){const lm=E.filter(g=>g.on&&g.k=='lmp'),pool=[...live('l'),...live('l'),...live('s'),...live('h'),...lm];const q=take(pool);if(q){q.on=0;if(q.k)q.hp=0;m.hg=Math.min(100,m.hg+(q.t=='s'?30:50));ev('kha',this.ecoKey(q));this.ecoRemain(a,q,0)}}}
   else if(m.k=='rek'){m.hg=Math.max(0,(m.hg??70)-C.R.hd*dt);if(m.hg<45&&Math.random()<.3){const pool=[...live('s'),...live('l')].concat(m.hg<20?E.filter(g=>g.on&&(g.k=='gna'||g.k=='lmp')):[]);const q=take(pool);if(q){q.on=0;if(q.k)q.hp=0;m.hg=Math.min(100,m.hg+(q.k=='gna'?45:q.t=='l'?55:35));ev('rek',this.ecoKey(q));this.ecoRemain(a,q,0)}}}
   else if(m.k=='lmp'){if(Math.random()<.05){const q=take([...live('s'),...live('s'),...live('l')]);if(q){q.on=0;ev('lmp',this.ecoKey(q))}}}
   else if(m.k=='gna'){if(Math.random()<.035){const q=take(live('c'));if(q){q.on=0;m.sz=Math.min(1.5,(m.sz||1)+.15);ev('gna','fc')}}}}
  // 개구리는 진드기를 잡아먹는다
  const L=live('l'),S=live('s');for(const f of L)if(S.length>L.length&&Math.random()<.06){const q=take(live('s'));if(q){q.on=0;ev('fl','fs')}}
  // 사체 → 균사 → 분해 → 진드기
  for(const f of live('h'))if(f.die&&f.die<now){f.on=0;ev('fu','h');if(live('s').length<a.s0+4){addF('s',f.x+(Math.random()-.5)*20,f.y+(Math.random()-.5)*14);ev('fs','fu')}}
  // 다시 자람: 진드기(나무 밑), 개구리(연못), 결정(바위 옆), 칠성장어(소용돌이), 유생(바위틈)
  if(live('s').length<a.s0&&Math.random()<.5){const tr=a.obs.filter(o=>o[2]>=1);if(tr.length){const o=take(tr);addF('s',(o[0]+.5)*T+(Math.random()-.5)*50,(o[1]+1.4)*T)}else{const[x,y]=spot();addF('s',x,y)}}
  if(live('l').length<a.l0&&Math.random()<.35&&a.pl&&a.pl.length){const lb=take(take(a.pl).lb);addF('l',lb.x+(Math.random()-.5)*lb.rx,lb.y+(Math.random()-.5)*lb.ry)}
  if(live('c').length<a.c0&&Math.random()<.25){const rk=a.obs.filter(o=>o[2]==0);if(rk.length){const o=take(rk);addF('c',(o[0]+.5)*T+(Math.random()-.5)*44,(o[1]+.5)*T+(Math.random()<.5?-1:1)*26)}}
  if(a.vt&&E.filter(e=>e.on&&e.k=='lmp').length<a.lm0&&Math.random()<.06){const vx=a.vx??400,vy=a.vy??180;E.push({st:'swim',t:0,cd:2,hit:0,on:1,avz:1,k:'lmp',x:vx+(Math.random()-.5)*60,y:vy+(Math.random()-.5)*40,hp:C.LM.hp});ev('vtx','lmp')}
  if(E.filter(e=>e.on&&e.k=='gna').length<a.gn0&&Math.random()<.04){const rk=a.obs.filter(o=>o[2]==0);if(rk.length){const o=take(rk);E.push({st:'idle',t:0,cd:0,hit:0,on:1,avz:1,k:'gna',x:(o[0]+.5)*T,y:(o[1]+.5)*T+28,hp:C.G.hp,sz:.8});ev('rock','gna')}}
  // 너무 많이 쌓이지 않게: 꺼진 먹이·몬스터는 정리
  if(F.length>60)a.food=F.filter(f=>f.on);if(E.length>30)a.en=E.filter(e=>e.on)}
 // 관찰 기록: 화면 안에서 처음 본 먹이 관계마다 한 번 알려 줌 (생태 관찰 n/N)
 ecoNote(p,q,x,y){if(!ECO[p]||!ECO[q])return;const k=p+'>'+q;this.ecoN=(this.ecoN||0)+1;(this.ecoSeen=this.ecoSeen||{});if(this.ecoSeen[k])return;this.ecoSeen[k]=1;
  const n=Object.keys(this.ecoSeen).length,txt=ECO[p].n+' → '+ECO[q].n;if(x!=null)this.dtx(x,y-16,txt,'#9fe8c0');if(!this.boss&&!this.mbOn)this.dtx(400,64,'생태 관찰 '+n+'/'+ECON+' — '+txt+(ECO[q].v?' ('+ECO[q].v+')':''),'#9fe8c0')}

 // 다시 들어온 방: 자리를 비운 사이 그 방에서 일어난 일(화면 밖 생태) 한 줄 요약
 ecoRecap(a){const e=a.eh,first=!a.ecoV;a.eh=null;a.ecoV=1;if(!e||first||this.boss||this.mbOn)return;
  const V={'kha>fl':['낫그늘이 청개구리를','번 먹음'],'kha>fs':['낫그늘이 진드기를','번 먹음'],'kha>lmp':['낫그늘이 칠성장어를','번 사냥'],'kha>h':['낫그늘이 사체를','번 먹음'],'rek>fs':['땅울음이 진드기를','번 먹음'],'rek>fl':['땅울음이 청개구리를','번 먹음'],'rek>gna':['땅울음이 유생을','번 사냥'],'rek>lmp':['땅울음이 칠성장어를','번 사냥'],'lmp>fs':['칠성장어가 진드기를','번 먹음'],'lmp>fl':['칠성장어가 청개구리를','번 먹음'],'fl>fs':['청개구리가 진드기를','번 먹음'],'gna>fc':['유생이 결정을','번 갉음'],'fu>h':['균사가 사체를','번 분해'],'fs>fu':['균사 자리에서 진드기가','마리 생겨남'],'vtx>lmp':['소용돌이에서 칠성장어가','마리 나옴'],'rock>gna':['바위틈에서 유생이','마리 깨어남']};
  const parts=Object.entries(e).filter(([k])=>V[k]).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,n])=>V[k][0]+' '+n+V[k][1]);if(!parts.length)return;
  const t=this.add.text(400,96,'자리를 비운 사이 — '+parts.join(' · '),ST({fontSize:'11px',color:'#a8f0c8',backgroundColor:'#0b0814ee',padding:{x:7,y:4}})).setOrigin(.5).setDepth(96).setAlpha(0);this.dec.push(t);
  this.tweens.add({targets:t,alpha:1,duration:400,hold:4200,yoyo:true,onComplete:()=>t.destroy()})}
