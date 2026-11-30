
 // ===================== v136 진드기 등짐: 주변에서 주운 물건을 등에 지고 다닌다 =====================
 // 결정 조각(무기물) · 공명 조각(공허 정수) · 이끼 덩이(유기물) · 균사 버섯(체력) · 돌멩이(아무것도 아님). 먹으면 그만큼 더 얻는다
 v136Pick(f){const a=this.cur,t=a.tr,R=Math.random();if(f.fu){f.cr='mush';return}if(R<.42){f.cr=0;return}const r=Math.random();
  f.cr=t=='mine'?(r<.45?'cry':r<.7?'res':'peb'):(t=='swamp'||t=='haven')?(r<.5?'moss':r<.7?'mush':'peb'):t=='lair'?(r<.5?'peb':r<.8?'mush':'cry'):(r<.3?'cry':r<.55?'moss':r<.75?'peb':r<.88?'res':'mush')}
 v136U(dt){if(!this.cur||this.boss||this.mbOn)return;const now=this.time.now,MP=this.minPts||[];
  for(const f of this.cur.food){if(f.t!='s')continue;
   if(!f.on||!f.spr){if(f.crS){const o=f.crS;f.crS=null;if(o.scene){if(f.cr&&f.cr!='peb'&&!f.eatenByPl)this.tweens.add({targets:o,y:o.y+6,alpha:0,duration:700,onComplete:()=>o.destroy()});else o.destroy()}}continue}
   if(f.cr===undefined)this.v136Pick(f);
   // 짐 없는 진드기가 광물·결정 곁을 지나면 줍는다
   if(!f.cr&&Math.random()<dt*.5){for(const[x,y]of MP)if(Math.hypot(x-f.spr.x,y-f.spr.y)<34){f.cr='res';this.v136Got(f,'공명 조각');break}
    if(!f.cr)for(const q of this.cur.food)if(q.on&&q.t=='c'&&q.spr&&Math.hypot(q.x-f.x,q.y-f.y)<26){f.cr='cry';this.v136Got(f,'결정 조각');break}}
   if(!f.cr)continue;
   if(!f.crS||!f.crS.scene){f.crS=this.add.image(f.spr.x,f.spr.y,'mc_'+f.cr).setDepth(5.1);this.dec.push(f.crS)}
   const s=f.spr,r=s.rotation,bob=Math.sin(now/120+(f.x||0))*.6;f.crS.setPosition(s.x-Math.sin(r)*2.5,s.y+Math.cos(r)*2.5+bob-3).setRotation(r*.25).setAlpha(s.alpha).setScale(Math.abs(s.scaleX));
   if(f.cr=='res'&&f.crS.alpha>0)f.crS.setTint(Math.sin(now/180+(f.x||0))>0?0xffffff:0xd8c8ff)}}
 v136Got(f,nm){const b=this.add.circle(f.spr.x,f.spr.y-4,5,0xbfeaff,0).setStrokeStyle(1,0xbfeaff,.8).setDepth(12);this.tweens.add({targets:b,scale:2.2,alpha:0,duration:500,onComplete:()=>b.destroy()});
  if(!this.v136GotT){this.v136GotT=1;this.dtx(f.spr.x,f.spr.y-18,'진드기가 '+nm+'을 주워 등에 붙였다','#bfeaff')}}
 consume(f){const cr=f.t=='s'&&f.cr,x=f.spr?f.spr.x:f.x,y=f.spr?f.spr.y:f.y;f.eatenByPl=1;this.v136Consume0(f);if(!cr)return;
  const B={cry:['무기 +2',()=>{this.mn+=2}],res:['공허 정수 +1',()=>{this.ess(1)}],moss:['유기 +2',()=>{this.org+=2}],mush:['체력 +4',()=>{this.en=Math.min(this.emax,this.en+4)}],peb:['등에 진 건 돌멩이였다',()=>{}]}[cr];B[1]();
  const t=this.add.text(x,y-24,B[0],ST({fontSize:'11px',color:cr=='peb'?'#a89fc0':'#bfeaff'})).setOrigin(.5).setDepth(70);this.tweens.add({targets:t,y:y-48,alpha:0,duration:1000,onComplete:()=>t.destroy()})}
