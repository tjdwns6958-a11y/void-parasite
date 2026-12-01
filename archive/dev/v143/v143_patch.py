#!/usr/bin/env python3
"""v142 -> v143: 제목 화면(시작/이어하기·게임 방법·설정·기록) · 설정 창(배경음/효과음 음량·소리 켬끔·화면 흔들림·화질) · 설명은 처음 한 번만
사용: python3 dev/v143/v143_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()
rep('<title>공허 기생충 v142</title>', '<title>공허 기생충 v143</title>')
rep("window.VP_VER='v142';", "window.VP_VER='v143';")
# 화질: '가볍게'면 렌더 배율을 1.5까지만
rep("window.VZ=window.__vpZ||Math.max(1,Math.min(3,", "window.__vpQ0=(()=>{try{return localStorage.getItem('vp_q')||'auto'}catch(e){return 'auto'}})();window.VZ=window.__vpZ||Math.max(1,Math.min(window.__vpQ0=='lo'?1.5:3,")
rep("function v116Tex(s){", "function vpSeen(){try{return localStorage.getItem('vp_seen')==='1'}catch(e){return true}}\nfunction v116Tex(s){")
# 켜질 때: 처음 한 번은 제목 화면 → (처음 하는 사람만) 설명. 시험 스크립트는 __vpNoTitle=1이면 예전 그대로
rep("else if(!window.__vpNoTree)this.time.delayedCall(30,()=>{const sv=this.loadSave();if(sv)this.resumeAsk(sv);else this.bsOpen(1)});",
    "else if(!window.__vpNoTree)this.time.delayedCall(30,()=>{if(window.__vpNoTitle){const sv=this.loadSave();if(sv)this.resumeAsk(sv);else this.bsOpen(1);return}if(!window.__vpTitled){window.__vpTitled=1;this.ttlOpen();return}const sv=this.loadSave();if(sv)this.resumeAsk(sv);else if(!vpSeen())this.bsOpen(1)});")
# 일시정지 창: '소리' 대신 '설정'
rep("o.push(b1,b2,b3,b4,this.fsBtn(782,14,301),this.sndBtn(782,52,301));", "o.push(b1,b2,b3,b4,this.fsBtn(782,14,301),this.setBtn(782,52,301));")
rep("\n hud(){\n", rd('v143_methods.js') + """
 setBtn(x,y,dp){const b=this.add.text(x,y,'설정',ST({fontSize:'13px',fontStyle:'bold',color:'#ece6f7',backgroundColor:'#2a2342',padding:{x:10,y:6}})).setOrigin(1,0).setDepth(dp).setInteractive();b.on('pointerup',()=>{VPS.sfx('ui');this.setOpen()});return b}
 hud(){
""")
# 설명을 한 번 닫으면 '본 것'으로 · 화면 흔들림 설정
rep("window.__vpBoot=()=>{", """(()=>{const P=G.prototype,bc=P.bsClose;P.bsClose=function(...a){try{localStorage.setItem('vp_seen','1')}catch(e){}return bc.apply(this,a)};
 const cr=P.create;P.create=function(...a){const r=cr.apply(this,a);const c=this.cameras.main,o=c.shake.bind(c);c.shake=(d,i,...q)=>{const k=[1,.45,0][VPS.ST.shk||0];if(!k)return c;return o(d,(i==null?.005:i)*k,...q)};return r}})();
window.__vpBoot=()=>{""")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
