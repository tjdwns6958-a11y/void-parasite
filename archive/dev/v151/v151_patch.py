#!/usr/bin/env python3
"""v150 -> v151: 처음 시작할 때 한 번 난이도 고르기(보통 / 쉬움 — 처음이라면 쉬움 추천). 뒤에는 설정에서 언제든
사용: python3 dev/v151/v151_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v150</title>', '<title>공허 기생충 v151</title>')
rep("window.VP_VER='v150';", "window.VP_VER='v151';")
rep("const go=()=>{this.ttlClose();if(!vpSeen())this.bsOpen(1)};",
    "const go0=()=>{this.ttlClose();if(!vpSeen())this.bsOpen(1)},go=()=>{let asked=0;try{asked=localStorage.getItem('vp_diff')}catch(e){}if(asked||vpSeen())return go0();this.diffAsk(go0)};")
rep("\n hud(){\n", """
 // v151: 처음 한 번 난이도 고르기
 diffAsk(done){if(this.dfO)return;const O=this.dfO=[],A=o=>{O.push(o);return o},D=390;
  A(this.add.rectangle(400,180,800,360,0x05030a,.82).setDepth(D).setInteractive());const g=A(this.add.graphics().setDepth(D+.1));g.fillStyle(0x16102a,.98).fillRoundedRect(170,58,460,244,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(170,58,460,244,14);
  A(this.add.text(400,88,'난이도를 고르세요',ST({fontSize:'20px',fontStyle:'bold'})).setOrigin(.5).setDepth(D+1));
  A(this.add.text(400,114,'나중에 설정에서 언제든 바꿀 수 있다',ST({fontSize:'11px',color:'#a99fc2'})).setOrigin(.5).setDepth(D+1));
  const pick=e=>{VPS.ST.easy=e?1:0;VPS.save();try{localStorage.setItem('vp_diff','1')}catch(_){}VPS.sfx('ui');O.forEach(o=>{if(o.scene)o.destroy()});this.dfO=null;this.time.delayedCall(10,done)};
  const card=(x,t,sub,col,e)=>{const b=A(this.add.text(x,180,t,ST({fontSize:'18px',fontStyle:'bold',color:'#12091f',backgroundColor:col,padding:{x:0,y:12},fixedWidth:170,align:'center'})).setOrigin(.5).setDepth(D+2).setInteractive({useHandCursor:true}));b.on('pointerdown',()=>pick(e));
   A(this.add.text(x,226,sub,ST({fontSize:'11px',color:'#c8bfe0',align:'center',lineSpacing:3})).setOrigin(.5,0).setDepth(D+1));return b};
  card(305,'쉬움','처음이라면 추천\\n받는 피해 60%','#7be0a8',1);card(495,'보통','몬스터와 보스를\\n제대로 상대하고 싶다면','#a65cff',0);
  this.dfPick=pick}
 hud(){
""")
# 게임패드: 난이도 창 — ← 쉬움 · → 보통 · A 고르기(기본 쉬움)
rep("const menu=s.ttO||s.dxO||", "const menu=s.dfO||s.ttO||s.dxO||")
rep("   if(s.dxO){if(jd(0)||jd(1))s.dexClose()}", "   if(s.dfO){if(L&&!prev.L)s.dfSel=1;if(R&&!prev.R)s.dfSel=0;if(jd(0))s.dfPick(s.dfSel??1)}\n   else if(s.dxO){if(jd(0)||jd(1))s.dexClose()}")
rep("if(!this.ttO||this.setO||this.bsO||this.rlO||this.dxO)return;", "if(!this.ttO||this.setO||this.bsO||this.rlO||this.dxO||this.dfO)return;")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
