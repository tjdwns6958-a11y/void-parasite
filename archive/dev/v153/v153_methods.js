
 // ===================== v153 2구역 생태: 산호충·감시자·산호 여왕·빛 포자·개구리 =====================
 v153Flash(x,y,c){const r=this.add.circle(x,y,8,c||0xc070ff,.7).setDepth(12);this.tweens.add({targets:r,scale:1.9,alpha:0,duration:150,onComplete:()=>r.destroy()})}
 // 가시 산호충: 숨은 채 지나가는 진드기(56px)·빛 포자(90px)를 사냥. 플레이어가 280px 밖이거나 시야가 막혔을 때만.
 // 성공 60% → 4초 소화(쏘지 않음) + 배부름 18~25초 / 놓치면 그 산호를 10초 동안 먹이들이 알아챔(m.sv)
 spnHunt(m,dt,p,d,hid){if(!hid||(m.fu||0)>0||m.cd>0)return 0;if(d<=280&&this.spnLos(m,p,hid))return 0;m.ht=(m.ht||0)-dt;if(m.ht>0)return 0;m.ht=.5;
  let q=null,bd=1e9;for(const f of this.cur.food)if(f.on&&f.spr&&f.t=='s'){const r=Math.hypot(f.x-m.x,f.y-m.y);if(r<56&&r<bd){bd=r;q=f}}
  for(const e of this.cur.en)if(e.on&&e.k=='lsp'&&e.spr&&!e.wu){const r=Math.hypot(e.x-m.x,e.y-m.y);if(r<90&&r<bd){bd=r;q=e}}
  if(!q)return 0;const g=this.add.graphics().setDepth(11.6);g.lineStyle(2,0xd8a0ff,.95).lineBetween(m.x,m.y-3,q.x,q.y);this.tweens.add({targets:g,alpha:0,duration:150,onComplete:()=>g.destroy()});this.v153Flash(m.x,m.y-3);
  if(Math.random()>=.6){m.sv=this.time.now+10000;m.ht=2;return 1}
  m.dg=4;m.fu=18+Math.random()*7;
  if(q.k){const s=q.spr;if(s&&s.scene)this.tweens.add({targets:s,x:m.x,y:m.y,duration:300,ease:'Quad.in'});this.time.delayedCall(300,()=>{if(q.on){this.ecoKill(q);this.ecoNote('spn','lsp',m.x,m.y)}})}
  else this.time.delayedCall(120,()=>{if(q.on)this.ecoEatFood(m,q,'spn')});return 1}
 // 빛나는 곳(산호·감시자 앞·광물) 근처 한 점 — 빛 포자가 끌려감
 v153Glow(m){const C2=[],T=C.T;for(const c of this.cur.cor||[])if(c.on!==0)C2.push([(c.c+.5)*T,(c.r+.5)*T]);for(const e of this.cur.en)if(e.on&&e.k=='wd')C2.push([e.x+Math.cos(e.fa||0)*90,e.y+Math.sin(e.fa||0)*90]);for(const pt of this.minPts||[])C2.push(pt);
  if(!C2.length)return null;const[x,y]=pick(C2),a=Math.random()*6.283,r=34+Math.random()*36;return[Phaser.Math.Clamp(x+Math.cos(a)*r,60,740),Phaser.Math.Clamp(y+Math.sin(a)*r,60,300)]}
 // 감시자 빛줄기 안인지(낫그늘이 은신처를 고를 때 피함)
 v153Lit(x,y){if(!this.bmD||!this.beams)return 0;try{for(const b of this.beams()){const d=Math.hypot(x-b.x,y-b.y);if(d>b.len||d<(b.o||0))continue;if(Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(y-b.y,x-b.x)-b.a))>b.hw)continue;if(this.los(b.x,b.y,x,y))return 1}}catch(e){}return 0}
 // 감시자: 쉬는 동안(idle) 빛줄기 앞 300px·±18°에 든 낫그늘·개구리를 1.2초 붙잡았다가 광선. 플레이어를 쫓은 뒤 6초·사냥 뒤 9초는 먹이를 안 봄. 사냥 중 빛에 들키거나 160px 안이면 바로 플레이어로
 wdPrey(m,dt){const now=this.time.now,p=this.pl,d=Math.hypot(p.x-m.x,p.y-m.y);
  if(m.st!='idle'&&(this.lit||d<160)){m.st='track';m.ign=now+6000;m.pq=null;if(m.spr)m.spr.clearTint();this.exc(m);return}
  if(m.st=='idle'){if(now<(m.ign||0)||now<(m.pfT||0))return;m.psT=(m.psT||0)-dt;if(m.psT>0)return;m.psT=.4;
   let b=null,bd=300;const ok=(x,y)=>{const dd=Math.hypot(x-m.x,y-m.y);if(dd>=bd||dd<30)return 0;if(Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(y-m.y,x-m.x)-m.fa))>.32)return 0;return this.los(m.x,m.y,x,y)?dd:0};
   for(const e of this.cur.en)if(e.on&&!e.k&&e.spr&&!e.mb&&!e.hid){const q=ok(e.x,e.y);if(q){bd=q;b=e}}
   for(const f of this.cur.food)if(f.on&&f.spr&&f.t=='l'){const q=ok(f.x,f.y);if(q){bd=q;b=f}}
   if(b){m.pq=b;m.st='phunt';m.lk=0}return}
  const q=m.pq;if(!q||!q.on||!q.spr){m.st='idle';m.pq=null;if(m.spr)m.spr.clearTint();return}
  const ta=Math.atan2(q.y-m.y,q.x-m.x);m.fa+=Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(ta-m.fa),-.9*dt,.9*dt);
  if(m.st=='phunt'){m.lk=(m.lk||0)+dt;if(Math.hypot(q.x-m.x,q.y-m.y)>340||!this.los(m.x,m.y,q.x,q.y)){m.st='idle';m.pq=null;return}if(m.lk>=1.2){m.st='pchg';m.tm=.85}}
  else if(m.st=='pchg'){if(m.spr)m.spr.setTint(Math.floor(now/80)%2?0xff8a8a:0xffffff);if(m.tm<=0){if(m.spr)m.spr.clearTint();this.laser(m,q);m.st='cool';m.tm=1.8;m.hp2=1;m.pfT=now+9000;m.pq=null}}}
 // 광선에 맞은 먹이: 개구리·낫그늘 → 사체(균사 순환으로)
 v153Zap(m,q){if(!q.on)return;const x=q.x,y=q.y;if(q.t=='l'){this.ecoRemain(this.cur,q,1);q.on=0;const s=q.spr;q.spr=null;if(s&&s.scene){s.setTintFill(0xffffff);this.tweens.add({targets:s,alpha:0,scale:.4,duration:300,onComplete:()=>s.destroy()})}this.ecoNote('wd','fl',x,y)}
  else{this.ecoRemain(this.cur,q,1);for(const k of['shS','eyeG'])if(q[k]){if(q[k].scene)q[k].destroy();q[k]=null}if(q.kAim){if(q.kAim.scene)q.kAim.destroy();q.kAim=null}this.ecoKill(q);this.ecoNote('wd','kha',x,y)}}
 // 산호 여왕(싸우지 않을 때): 산호 사이를 0.3배 속도로 거닐다 160px 안 진드기·결정에게 기어가 촉수로 끌어와 씹음.
 // 씹는 동안은 감지 180px, 들키면 0.6초 뒤 '!'. 한 번 먹으면 14~20초 쉼
 qnIdle(m,dt,d){const now=this.time.now,eating=m.st=='qeat';
  if(m.al>0){m.al-=dt;if(m.al<=0){m.st='fight';this.exc(m);m.cd=Math.min(m.cd,2);m.pq=null}return}
  if(d<(eating?180:330)){if(eating)m.al=.6;else{m.st='fight';this.exc(m);m.cd=Math.min(m.cd,2);m.pq=null}return}
  if(eating){m.tm2=(m.tm2||0)-dt;const q=m.pq;if(q&&q.t=='c'&&q.spr)q.spr.setScale(Math.max(.3,m.tm2/2));if(m.tm2<=0){if(q&&q.on&&q.t=='c'){q.on=0;if(q.spr){q.spr.destroy();q.spr=null}this.ecoNote('qn','fc',q.x,q.y)}m.pq=null;m.st='idle';m.qfu=now+14000+Math.random()*6000}return}
  m.qsT=(m.qsT||0)-dt;if(m.qsT<=0){m.qsT=.6;if(now>(m.qfu||0)&&!m.pq){let b=null,bd=160;for(const f of this.cur.food)if(f.on&&f.spr&&(f.t=='s'||f.t=='c')){const q=Math.hypot(f.x-m.x,f.y-m.y);if(q<bd){bd=q;b=f}}m.pq=b}
   if(!m.pq&&(m.wx==null||Math.hypot(m.wx-m.x,m.wy-m.y)<10||Math.random()<.06)){const cs=(this.cur.cor||[]).filter(c=>c.on!==0);if(cs.length&&Math.random()<.7){const c=pick(cs);m.wx=Phaser.Math.Clamp((c.c+.5)*C.T+(Math.random()-.5)*60,60,740);m.wy=Phaser.Math.Clamp((c.r+.5)*C.T+30+Math.random()*20,60,300)}else{m.wx=100+Math.random()*600;m.wy=80+Math.random()*200}}}
  const q=m.pq;if(q&&(!q.on||!q.spr)){m.pq=null;return}const tx=q?q.x:m.wx,ty=q?q.y:m.wy;if(tx==null)return;const dd=Math.hypot(tx-m.x,ty-m.y);
  if(q&&dd<32){m.st='qeat';m.tm2=q.t=='c'?2:1.5;const g=this.add.graphics().setDepth(11.5);g.lineStyle(2,0xff8ad8,.9).lineBetween(m.x,m.y,q.x,q.y);this.tweens.add({targets:g,alpha:0,duration:400,onComplete:()=>g.destroy()});if(q.t=='s')this.time.delayedCall(250,()=>{if(q.on)this.ecoEatFood(m,q,'qn')});return}
  if(dd>6){const sp=q?20:13;this.mv(m,(tx-m.x)/dd*sp*dt,(ty-m.y)/dd*sp*dt,26,1)}}
 // 개구리 혀: 앉은 개구리 50px 안으로 떠 온 빛 포자를 낚아챔
 v153Tongue(f,q){const g=this.add.graphics().setDepth(12);g.lineStyle(2,0xff8ab0,1).lineBetween(f.x,f.y-4,q.x,q.y);this.time.delayedCall(60,()=>g.destroy());if(f.spr)this.tweens.add({targets:f.spr,scaleY:.8,duration:90,yoyo:true});
  const s=q.spr;if(s&&s.scene)this.tweens.add({targets:s,x:f.x,y:f.y-4,duration:120});this.time.delayedCall(120,()=>{if(q.on){this.ecoKill(q);this.ecoNote('fl','lsp',f.x,f.y)}})}
 // 생태 도감(v153): 1구역 / 2구역 탭
 dexOpen(){if(this.dxO)return;try{if(!this.textures.exists('lmpH')&&this.vtxTex)this.vtxTex()}catch(e){}const O=this.dxO=[],A=o=>{O.push(o);return o},D=380,dx=VPDEX.d,Z=this.dxZ||((this.zi||1)>=2?2:1);
  A(this.add.rectangle(400,180,800,360,0x05030a,.75).setDepth(D).setInteractive());
  const g=A(this.add.graphics().setDepth(D+.1));g.fillStyle(0x16102a,.98).fillRoundedRect(14,10,772,340,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(14,10,772,340,14);
  const S1=['kha','rek','lmp','gna','fl','fs','fc','fu','h'],S2=['spn','lsp','wd','qn'],SA=S1.concat(S2),SP=Z==1?S1:S2,W=Z==1?ECOW.slice(0,14):ECOW.slice(14),ns=SA.filter(k=>dx.seen[k]).length,ne=ECOW.filter(([p,q])=>dx.eco[p+'>'+q]).length;
  A(this.add.text(34,30,'생태 도감',ST({fontSize:'20px',fontStyle:'bold'})).setOrigin(0,.5).setDepth(D+1));
  A(this.add.text(150,31,'만난 생물 '+ns+'/'+SA.length+' · 먹이 관계 '+ne+'/'+ECOW.length+' — 판이 끝나도 남는다',ST({fontSize:'11px',color:'#a99fc2'})).setOrigin(0,.5).setDepth(D+1));
  const close=()=>{O.forEach(o=>{if(o.scene)o.destroy()});this.dxO=null;if(this.dxK)this.input.keyboard.off('keydown',this.dxK)};this.dexClose=close;
  [[1,'1구역'],[2,'2구역 심연']].forEach(([z,t],i)=>{const b=A(this.add.text(548+i*70,30,t,ST({fontSize:'11px',fontStyle:'bold',color:Z==z?'#12091f':'#cfc5e8',backgroundColor:Z==z?'#9fe8c0':'#2a2342',padding:{x:8,y:4}})).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));b.on('pointerdown',()=>{if(Z==z)return;VPS.sfx('ui');this.dxZ=z;this.time.delayedCall(10,()=>{close();this.dexOpen()})})});
  const IC={kha:'kha',rek:this.textures.exists('rek')?'rek':'mound',lmp:'lmpH',gna:'gna',fl:'fl1',fs:'f_s',fc:'f_c',fu:'mush',h:'fleshM',spn:'spn',lsp:'lsp',wd:'wd',qn:'qn'};
  const DS={kha:'바위 틈에 숨었다 덮쳐 독침을 찌른다',rek:'땅속을 헤엄치다 솟구쳐 문다',lmp:'소용돌이에서 나와 물고 달아난다',gna:'결정을 갉고, 들키면 몸을 만다',fl:'연못가에서 진드기와 포자를 잡아먹는다',fs:'등에 이것저것 지고 다니는 먹이',fc:'바닥에서 솟은 광물, 무기물 재료',fu:'사체를 분해해 진드기와 포자를 낳는다',h:'모든 것은 결국 누군가의 먹이',
   spn:'산호에 숨어 지나가는 먹이를 가시로 잡는다',lsp:'빛에 끌려 떠다니고, 균사에서 피어난다',wd:'빛줄기에 걸린 것을 광선으로 사냥한다',qn:'산호 사이를 거닐며 진드기와 결정을 먹는다'};
  SP.forEach((k,i)=>{const x=30+(i%3)*156,y=52+Math.floor(i/3)*98,on=!!dx.seen[k];g.fillStyle(on?0x221a3c:0x1a1430,1).fillRoundedRect(x,y,148,90,8);if(on){g.lineStyle(1,0x4a3a78,1).strokeRoundedRect(x,y,148,90,8)}
   if(this.textures.exists(IC[k])){const im=A(this.add.image(x+24,y+26,IC[k]).setDepth(D+1));const s=Math.min(34/(im.height||1),40/(im.width||1));im.setScale(s);if(!on)im.setTintFill(0x0b0814).setAlpha(.8)}
   else A(this.add.circle(x+24,y+26,10,on?0x7a5ab4:0x0b0814).setDepth(D+1));
   A(this.add.text(x+48,y+18,on?ECO[k].n:'???',ST({fontSize:'12px',fontStyle:'bold',color:on?'#ece6f7':'#6f6590'})).setOrigin(0,.5).setDepth(D+1));
   const kc=dx.kill[k]||0;A(this.add.text(x+48,y+36,on?(kc?'처치 '+kc:(ECO[k].v?ECO[k].v:'만남')):'만나지 못함',ST({fontSize:'10px',color:on?'#ffb0c8':'#6f6590'})).setOrigin(0,.5).setDepth(D+1));
   A(this.add.text(x+10,y+56,on?DS[k]:'아직 모른다',ST({fontSize:'10px',color:on?'#c8bfe0':'#6f6590',wordWrap:{width:130,useAdvancedWrap:true},lineSpacing:2})).setOrigin(0,0).setDepth(D+1))});
  const rx=504,nz=W.filter(([p,q])=>dx.eco[p+'>'+q]).length;g.fillStyle(0x1d1633,1).fillRoundedRect(rx-8,52,282,286,8);
  A(this.add.text(rx+4,66,(Z==1?'1구역':'2구역')+' 먹이 관계 '+nz+'/'+W.length,ST({fontSize:'12px',fontStyle:'bold',color:'#9fe8c0'})).setOrigin(0,.5).setDepth(D+1));
  W.forEach(([p,q],i)=>{const y=88+i*17.5,on=!!dx.eco[p+'>'+q];A(this.add.text(rx+4,y,on?ECO[p].n+'  →  '+ECO[q].n+(ECO[q].v?' ('+ECO[q].v+')':''):'???  →  ???',ST({fontSize:'10px',color:on?'#d8f5e6':'#5e5478'})).setOrigin(0,.5).setDepth(D+1))});
  const cb=A(this.add.text(770,30,'닫기',ST({fontSize:'13px',fontStyle:'bold',color:'#12091f',backgroundColor:'#a65cff',padding:{x:14,y:5}})).setOrigin(1,.5).setDepth(D+2).setInteractive({useHandCursor:true}));
  cb.on('pointerdown',()=>{VPS.sfx('ui');this.time.delayedCall(10,close)});this.dxK=e=>{if(e.key=='Escape'&&this.dxO)close();else if((e.key=='ArrowLeft'||e.key=='ArrowRight')&&this.dxO){this.dxZ=Z==1?2:1;close();this.dexOpen()}};this.input.keyboard.on('keydown',this.dxK)}
