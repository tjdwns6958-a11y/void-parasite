#!/usr/bin/env python3
"""v147 -> v148: 난이도 '쉬움'(받는 피해 60%) — 설정에서 언제든 · 제목·게임 오버·기록에 표시
사용: python3 dev/v148/v148_patch.py index.html"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v147</title>', '<title>공허 기생충 v148</title>')
rep("window.VP_VER='v147';", "window.VP_VER='v148';")
# 설정 창: 판을 키우고 줄을 다시 배치, 난이도 줄 추가
rep("g.fillStyle(0x16102a,.98).fillRoundedRect(180,34,440,292,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(180,34,440,292,14);\n  A(this.add.text(400,60,'설정'",
    "g.fillStyle(0x16102a,.98).fillRoundedRect(180,18,440,326,14);g.lineStyle(2,0x7a5ab4,1).strokeRoundedRect(180,18,440,326,14);\n  A(this.add.text(400,42,'설정'")
rep("lab(92,'배경음');bar(92,'m');lab(122,'효과음');bar(122,'s');", "lab(74,'배경음');bar(74,'m');lab(102,'효과음');bar(102,'s');")
rep("lab(154,'소리');pill(360,154,", "lab(132,'소리');pill(360,132,")
rep("pill(432,154,'끔',!!ST2.mute,", "pill(432,132,'끔',!!ST2.mute,")
rep("lab(184,'화면 흔들림');", "lab(160,'화면 흔들림');")
rep("forEach(([t,v],i)=>pill(360+i*72,184,", "forEach(([t,v],i)=>pill(360+i*72,160,")
rep("lab(214,'화질');[['선명하게','auto'],['가볍게','lo']].forEach(([t,v],i)=>pill(372+i*96,214,", "lab(188,'화질');[['선명하게','auto'],['가볍게','lo']].forEach(([t,v],i)=>pill(372+i*96,188,")
rep("A(this.add.text(560,214,q==(window.__vpQ0||'auto')?'':'다시 켜면 적용',", "A(this.add.text(560,188,q==(window.__vpQ0||'auto')?'':'다시 켜면 적용',")
rep("lab(244,'진동');const vb=ST2.vib!==0;pill(360,244,'켬',vb,()=>{ST2.vib=1;VPS.save();VPPAD.buzz(30,.5)},60);pill(432,244,'끔',!vb,()=>{ST2.vib=0;VPS.save()},60);",
    "lab(216,'진동');const vb=ST2.vib!==0;pill(360,216,'켬',vb,()=>{ST2.vib=1;VPS.save();VPPAD.buzz(30,.5)},60);pill(432,216,'끔',!vb,()=>{ST2.vib=0;VPS.save()},60);\n"
    "  lab(244,'난이도');pill(360,244,'보통',!ST2.easy,()=>{ST2.easy=0;VPS.save();if(this.lin&&this.recalc)this.recalc()},60);pill(432,244,'쉬움',!!ST2.easy,()=>{ST2.easy=1;VPS.save();if(this.lin&&this.recalc)this.recalc()},60);"
    "A(this.add.text(472,244,'받는 피해 60%',ST({fontSize:'10px',color:'#a99fc2'})).setOrigin(0,.5).setDepth(D+1));")
rep("const cb=A(this.add.text(400,280,'닫기',ST({fontSize:'14px'", "const cb=A(this.add.text(400,288,'닫기',ST({fontSize:'14px'")
rep("A(this.add.text(400,312,'공허 기생충 '+(window.VP_VER||'')", "A(this.add.text(400,324,'공허 기생충 '+(window.VP_VER||'')")
# 제목: 쉬움이면 시작 단추 아래에 표시
rep("  const sb={fontSize:'12px',color:'#ded4f5',backgroundColor:'#241c38',padding:{x:0,y:7},fixedWidth:92,align:'center'};",
    "  if(VPS.ST.easy&&!sv)A(this.add.text(400,278,'난이도: 쉬움 (받는 피해 60%)',ST({fontSize:'10px',color:'#9fe8c0'})).setOrigin(.5).setDepth(D+1));\n  const sb={fontSize:'12px',color:'#ded4f5',backgroundColor:'#241c38',padding:{x:0,y:7},fixedWidth:92,align:'center'};")
# 기록 목록: 쉬움 표시
rep("A(this.add.text(658,y,'Lv.'+(r.lv||1)+' · '+mm(r.t||0),", "A(this.add.text(658,y,(r.easy?'쉬움 · ':'')+'Lv.'+(r.lv||1)+' · '+mm(r.t||0),")
# 받는 피해 배율 · 판에 표시
rep("window.__vpBoot=()=>{", """(()=>{const P=G.prototype,W=(name,f)=>{const o=P[name];if(typeof o!='function')return;P[name]=function(...a){return f.call(this,o,a)}};
 W('recalc',function(o,a){const r=o.apply(this,a);if(VPS.ST.easy){this.dmt=(this.dmt||1)*.6;this.__easy=1}return r});
 W('end',function(o,a){if(this.__easy&&a[1])a[1]+='  ·  쉬움';return o.apply(this,a)});
 W('recCard',function(o,a){const r=o.apply(this,a);if(this.__easy){try{const H=JSON.parse(localStorage.getItem('vp_rec')||'[]');if(H[0]&&!H[0].easy){H[0].easy=1;localStorage.setItem('vp_rec',JSON.stringify(H))}}catch(e){}}return r});
})();
window.__vpBoot=()=>{""")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
