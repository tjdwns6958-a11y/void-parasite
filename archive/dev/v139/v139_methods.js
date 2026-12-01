
 // ===================== v139 낫그늘 걸음 · 진드기 등짐 알림 =====================
 // 낫그늘: 실제로 움직인 거리만큼 걸음이 나아감 → 다리 그림 2장 번갈아 + 들썩 + 좌우로 조금 · 바닥 그림자
 khaWalk(m,s,rot){const mvd=Math.hypot(m.x-(m.wx0??m.x),m.y-(m.wy0??m.y));m.wx0=m.x;m.wy0=m.y;m.wph=(m.wph||0)+Math.min(mvd,8)*.32;
  const wk=mvd>.25,b0=this.skin(m,'kha'),fr=wk?(Math.sin(m.wph)>0?'_a':'_b'):'';if(this.textures.exists(b0+'_a')&&s.texture.key!==b0+fr)s.setTexture(b0+fr);
  m.bob=wk?-Math.abs(Math.sin(m.wph))*1.3:0;m.sway=wk?Math.sin(m.wph)*.045:0;
  if(!m.shS||!m.shS.scene){m.shS=this.add.ellipse(m.x,m.y,26,11,0x000000,.26).setDepth(8.9);this.dec.push(m.shS)}m.shS.setPosition(m.x,m.y+5).setVisible(s.visible!==false).setAlpha(.26*s.alpha)}
 v139U(){if(!this.cur||this.boss||this.mbOn)return;for(const m of this.cur.en)if(m.shS&&(!m.on||!m.spr)){if(m.shS.scene)m.shS.destroy();m.shS=null}
  // 등짐 진 진드기에 처음 다가가면 무엇인지 한 번
  const p=this.pl,T=this.v139T||(this.v139T={}),N={cry:['결정 조각','먹으면 무기 +2'],res:['공명 조각','먹으면 공허 정수 +1'],moss:['빛이끼','먹으면 유기 +2'],mush:['균사 버섯','먹으면 체력 +4'],peb:['돌멩이','아무 쓸모 없음']};
  if(this.v139c>this.time.now)return;this.v139c=this.time.now+250;
  for(const f of this.cur.food){if(!f.on||!f.spr||f.t!='s'||!f.cr||T[f.cr])continue;if(Math.hypot(f.spr.x-p.x,f.spr.y-p.y)>80)continue;T[f.cr]=1;const[n,e]=N[f.cr];
   const t=this.add.text(f.spr.x,f.spr.y-20,'등에 '+n+'을 진 진드기 — '+e,ST({fontSize:'10px',color:'#bfeaff',backgroundColor:'#0b0814dd',padding:{x:6,y:3}})).setOrigin(.5,1).setDepth(95).setAlpha(0);this.dec.push(t);this.tweens.add({targets:t,alpha:1,duration:250,hold:3200,yoyo:true,onComplete:()=>t.destroy()});return}}
