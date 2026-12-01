#!/usr/bin/env python3
"""v152 -> v153 (생태 검토 묶음 2): 2구역 고유 생물을 먹이 그물에 잇기 — 설계 dev/v153/DESIGN.md (v2, eco-reviewer 사전 검토 반영)
새 관계 8개(ECOW 14→22): spn>fs · spn>lsp · fl>lsp · lsp>fu · wd>kha · wd>fl · qn>fs · qn>fc. 도감 13종·1/2구역 탭
사용: python3 dev/v153/v153_patch.py index.html"""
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
rep('<title>공허 기생충 v152</title>', '<title>공허 기생충 v153</title>')
rep("window.VP_VER='v152';", "window.VP_VER='v153';")
# 생물·관계 목록
rep("fu:{n:'공허 균사',v:'균'},h:{n:'사체',v:'분해'}};", "fu:{n:'공허 균사',v:'균'},h:{n:'사체',v:'분해'},spn:{n:'가시 산호충'},lsp:{n:'빛 포자'},wd:{n:'감시자'},qn:{n:'산호 여왕'}};")
rep("['gna','fc'],['fu','h'],['fs','fu']],ECON=ECOW.length;", "['gna','fc'],['fu','h'],['fs','fu'],['spn','fs'],['spn','lsp'],['fl','lsp'],['lsp','fu'],['wd','kha'],['wd','fl'],['qn','fs'],['qn','fc']],ECON=ECOW.length;")
# 배치: 산호 숲 진드기 2→4 + 빛 포자 1~2 · 감시탑 개구리 1→2 + 정예 감시탑에도 낫그늘 1 · 2구역 일반 방 절반에 빛 포자 1~2(심연 변종)
rep("if(t=='coral'){nr(a,'s',2);nr(a,'c',2)}", "if(t=='coral'){nr(a,'s',4);nr(a,'c',2)}")
rep("if(t=='watch'){nr(a,'c',3);nr(a,'s',3);nr(a,'l',1)}", "if(t=='watch'){nr(a,'c',3);nr(a,'s',3);nr(a,'l',2)}")
rep("   if(a.el){const p=spot(a,null,1);if(p)P(a,{k:'qn',...p,hp:C.QN.hp,cd:2})}continue}",
    "   if(a.el){const p=spot(a,null,1);if(p)P(a,{k:'qn',...p,hp:C.QN.hp,cd:2})}for(let i=1+rnd(2);i>0;i--){const p=spot(a,null,1);if(p)P(a,{k:'lsp',...p,hp:C.LS.hp})}continue}")
rep("if(a.el){const p=spot(a,null,1);if(p)P(a,{k:'wd',...p,hp:C.WD.hp,fa:Math.random()*6.283,sd:Math.random()<.5?1:-1})}else if(dd>=2){",
    "if(a.el){const p=spot(a,null,1);if(p)P(a,{k:'wd',...p,hp:C.WD.hp,fa:Math.random()*6.283,sd:Math.random()<.5?1:-1});const q=spot(a,rocks,1);if(q)P(a,{...q,hp:C.E.hp})}else if(dd>=2){")
rep("  if(a===start||t=='haven')continue;", "  if(a===start||t=='haven')continue;\n  if(z==2&&t!='coral'&&t!='watch'&&Math.random()<.5)for(let i=1+rnd(2);i>0;i--){const p=spot(a,null,1);if(p)P(a,{k:'lsp',...p,hp:C.LS.hp})}")
# 숨은 산호충은 먹이들이 산호로 여김(놓쳐서 들킨 10초 동안만 위협)
rep("for(const m of this.cur.en)if(m.on&&m!==self&&m.k!='gna'&&!(nr&&m.k=='rek')){", "for(const m of this.cur.en)if(m.on&&m!==self&&m.k!='gna'&&!(nr&&m.k=='rek')&&!(m.k=='spn'&&m.st=='hide'&&!(this.time.now<m.sv))){")
# 낫그늘: 생태 키 · 사체
rep("ecoKey(f){return f.k?f.k:f.t=='l'?'fl'", "ecoKey(f){return f.k?f.k:(f.t==null&&f.hp!=null)?'kha':f.t=='l'?'fl'")
rep("ecoRemTex(q){return q.k=='lmp'?'lmpH':q.k=='gna'?this.skin(q,'gnac'):(q.tex||'fl1')}", "ecoRemTex(q){return q.k=='lmp'?'lmpH':q.k=='gna'?this.skin(q,'gnac'):(!q.k&&q.t==null)?this.skin(q,'kha'):(q.tex||'fl1')}")
rep("ecoRemain(a,q,onS){if(!(q.t=='l'||q.k=='lmp'||q.k=='gna')||Math.random()>=.35)return;", "ecoRemain(a,q,onS){const kq=!q.k&&q.t==null&&q.hp!=null;if(!(q.t=='l'||q.k=='lmp'||q.k=='gna'||kq)||Math.random()>=(kq?1:.35))return;")
# 다시 생긴 빛 포자는 경험치 0
rep("this.gainXp(xp);if(m.k=='qn'||m.k=='wd')", "this.gainXp(m.nx?0:xp);if(m.k=='qn'||m.k=='wd')")
# 가시 산호충: 소화 중엔 쏘지 않음 · 숨은 채 먹이 사냥
rep("if(m.st=='stun'){s.setPosition(m.x+Math.sin(now/35)*2,m.y).setRotation(Math.sin(now/80)*.4);if(m.tm<=0){m.st='out';m.cd=Math.max(m.cd,.8)}return}",
    "if(m.st=='stun'){s.setPosition(m.x+Math.sin(now/35)*2,m.y).setRotation(Math.sin(now/80)*.4);if(m.tm<=0){m.st='out';m.cd=Math.max(m.cd,.8)}return}\n  m.fu=(m.fu||0)-dt;if(m.dg>0&&!m.wu&&!m.bn){m.dg-=dt;const k=Math.sin(Math.min(1,(4-m.dg)/4)*Math.PI);s.setScale(1+.18*k,1+.12*k).setPosition(m.x,m.y+(hid?-3:0));if(m.dg<=0)s.setScale(1);return}")
rep("  else{if(!hid&&d<150)this.mv(m,-dx/d*34*dt,-dy/d*34*dt,16);", "  else if(this.spnHunt(m,dt,p,d,hid)){}\n  else{if(!hid&&d<150)this.mv(m,-dx/d*34*dt,-dy/d*34*dt,16);")
# 빛 포자: 떠돌 목표 40%는 빛나는 곳
rep("if(m.tm<=0||m.wx==null){m.tm=2+Math.random()*2.5;m.wx=80+Math.random()*640;m.wy=70+Math.random()*220}",
    "if(m.tm<=0||m.wx==null){m.tm=2+Math.random()*2.5;const lt=Math.random()<.4?this.v153Glow(m):null;if(lt){m.wx=lt[0];m.wy=lt[1]}else{m.wx=80+Math.random()*640;m.wy=70+Math.random()*220}}")
# 감시자: 쉬는 동안 먹이 사냥 · 플레이어를 쫓은 뒤 6초는 먹이 무시 · 사냥 뒤엔 다시 쉼
rep("if(m.st=='idle'){m.fa+=dt*.45*(m.sd||1);if(this.lit||d<160){m.st='track';this.exc(m)}}",
    "if(m.st=='idle'){m.fa+=dt*.45*(m.sd||1);if(this.lit||d<160){m.st='track';m.ign=now+6000;this.exc(m)}else this.wdPrey(m,dt)}\n  else if(m.st=='phunt'||m.st=='pchg'){this.wdPrey(m,dt)}")
rep("else if(m.st=='cool'){if(m.tm<=0){m.st='track';m.cd=.6}}", "else if(m.st=='cool'){if(m.tm<=0){m.st=m.hp2?'idle':'track';m.hp2=0;m.cd=.6}}")
rep("laser(m){const a=m.fa,", "laser(m,q){const a=m.fa,")
rep("this.tweens.add({targets:g,alpha:0,duration:350,onComplete:()=>g.destroy()});this.cameras.main.shake(140,.006);",
    "this.tweens.add({targets:g,alpha:0,duration:350,onComplete:()=>g.destroy()});this.cameras.main.shake(140,q?.002:.006);if(q&&q.on){const qx=q.x-ox,qy=q.y-oy,qt=qx*Math.cos(a)+qy*Math.sin(a),qn=Math.abs(-qx*Math.sin(a)+qy*Math.cos(a));if(qt>-6&&qt<L+10&&qn<20)this.v153Zap(m,q)}")
# 낫그늘은 감시자 빛줄기 안을 은신처로 고르지 않음
rep("const sc=Math.min(Math.hypot(x-p.x,y-p.y),260)-dm*.6+Math.random()*30;", "const sc=Math.min(Math.hypot(x-p.x,y-p.y),260)-dm*.6+Math.random()*30-(this.v153Lit(x,y)?200:0);")
# 산호 여왕: 싸우지 않을 때 거닐며 먹음
rep("if(m.st=='idle'){if(d<330){m.st='fight';this.exc(m);m.cd=Math.min(m.cd,2)}}", "if(m.st=='idle'||m.st=='qeat'){this.qnIdle(m,dt,d)}")
# 균사 분해(화면 안): 2구역이면 진드기와 함께 50%로 빛 포자
rep("  this.ecoNote('fu','h',f.x,f.y);if(n)this.time.delayedCall(900,()=>this.ecoNote('fs','fu',f.x,f.y))}",
    "  this.ecoNote('fu','h',f.x,f.y);if(n)this.time.delayedCall(900,()=>this.ecoNote('fs','fu',f.x,f.y));\n  if((this.zi||1)>=2&&Math.random()<.5){const e={k:'lsp',x:f.x,y:f.y-6,hp:C.LS.hp,st:'idle',t:0,cd:2,hit:0,on:1,avz:1,nx:1};a.en.push(e);this.mkSpr(e);if(e.spr){e.spr.setAlpha(0);this.tweens.add({targets:e.spr,alpha:1,duration:900})}this.time.delayedCall(1500,()=>this.ecoNote('lsp','fu',f.x,f.y))}}")
# 빛 포자 다시 생김(화면 안 6%·방마다 4번·경험치 0)
rep("if(a.lm0==null)a.lm0=a.en.filter(e=>e.k=='lmp').length;", "if(a.lm0==null)a.lm0=a.en.filter(e=>e.k=='lmp').length;if(a.ls0==null)a.ls0=a.en.filter(e=>e.k=='lsp').length;")
rep("\n ecoLive(a){this.ecoBase(a);const T=C.T;\n",
    "\n ecoLive(a){this.ecoBase(a);const T=C.T;\n  if(a.ls0&&a.en.filter(e=>e.on&&e.k=='lsp').length<a.ls0&&(a.lsR||0)<4&&Math.random()<.06&&!this.over){const lt=this.v153Glow({})||[80+Math.random()*640,70+Math.random()*220];if(Math.hypot(lt[0]-this.pl.x,lt[1]-this.pl.y)>140){a.lsR=(a.lsR||0)+1;const e={k:'lsp',x:lt[0],y:lt[1],hp:C.LS.hp,st:'idle',t:0,cd:2,hit:0,on:1,avz:1,nx:1};a.en.push(e);this.mkSpr(e);if(e.spr){e.spr.setAlpha(0);this.tweens.add({targets:e.spr,alpha:1,duration:1200})}}}\n")
# 화면 밖
rep("else if(m.k=='gna'){if(Math.random()<.035){const q=take(live('c'));if(q){q.on=0;m.sz=Math.min(1.5,(m.sz||1)+.15);ev('gna','fc')}}}}",
    "else if(m.k=='gna'){if(Math.random()<.035){const q=take(live('c'));if(q){q.on=0;m.sz=Math.min(1.5,(m.sz||1)+.15);ev('gna','fc')}}}\n"
    "   else if(m.k=='spn'){m.sf=(m.sf||0)-dt;if(m.sf<=0&&Math.random()<.06){const q=take([...live('s'),...E.filter(e=>e.on&&e.k=='lsp')]);if(q){q.on=0;if(q.k)q.hp=0;m.sf=20;ev('spn',this.ecoKey(q))}}}\n"
    "   else if(m.k=='wd'){const ks=E.filter(e=>e.on&&!e.k);if(ks.length>1&&Math.random()<.005){const q=take(ks);this.ecoRemain(a,q,0);q.on=0;q.hp=0;ev('wd','kha')}else if(Math.random()<.02){const q=take(live('l'));if(q){this.ecoRemain(a,q,0);q.on=0;ev('wd','fl')}}}\n"
    "   else if(m.k=='qn'){if(Math.random()<.04){const q=take(live('s'));if(q){q.on=0;ev('qn','fs')}}else if(Math.random()<.03){const q=take(live('c'));if(q){q.on=0;ev('qn','fc')}}}}")
rep("addF('s',f.x+(Math.random()-.5)*20,f.y+(Math.random()-.5)*14);ev('fs','fu')}}",
    "addF('s',f.x+(Math.random()-.5)*20,f.y+(Math.random()-.5)*14);ev('fs','fu')}if((this.zi||1)>=2&&Math.random()<.5){E.push({k:'lsp',x:f.x,y:f.y,hp:C.LS.hp,st:'idle',t:0,cd:2,hit:0,on:1,avz:1,nx:1});ev('lsp','fu')}}\n"
    "  {const ls=()=>E.filter(e=>e.on&&e.k=='lsp');for(const f of live('l'))if(ls().length>live('l').length&&Math.random()<.04){const q=take(ls());if(q){q.on=0;q.hp=0;ev('fl','lsp')}}\n"
    "   if(a.ls0&&ls().length<a.ls0&&Math.random()<.3){const[x,y]=spot();E.push({k:'lsp',x,y,hp:C.LS.hp,st:'idle',t:0,cd:2,hit:0,on:1,avz:1,nx:1});ev('glow','lsp')}}")
# 자리를 비운 사이 문구
rep("const V={'kha>fl':['낫그늘이 청개구리를','번 먹음'],",
    "const V={'spn>fs':['산호충이 진드기를','번 잡음'],'spn>lsp':['산호충이 빛 포자를','번 떨어뜨림'],'fl>lsp':['개구리가 빛 포자를','번 삼킴'],'lsp>fu':['균사에서 빛 포자가','개 피어오름'],'wd>kha':['감시자가 낫그늘을','번 사냥'],'wd>fl':['감시자가 개구리를','번 사냥'],'qn>fs':['산호 여왕이 진드기를','번 먹음'],'qn>fc':['산호 여왕이 결정을','번 갉음'],'glow>lsp':['빛 포자가','개 새로 떠오름'],'kha>fl':['낫그늘이 청개구리를','번 먹음'],")
# 개구리 혀(빛 포자) — flee 뒤에 붙임
rep("window.__vpBoot=()=>{", """(()=>{const P=G.prototype,o=P.flee;P.flee=function(f,dt,p){const r=o.call(this,f,dt,p);if(f.t=='l'&&f.st=='sit'&&f.spr&&!this.over){f.lsT=(f.lsT||0)-dt;if(f.lsT<=0){f.lsT=.4;const q=this.cur.en.find(e=>e.on&&e.k=='lsp'&&e.spr&&!e.wu&&Math.hypot(e.x-f.x,e.y-f.y)<50);if(q)this.v153Tongue(f,q)}}return r}})();
window.__vpBoot=()=>{""")
rep("\n hud(){\n", rd('v153_methods.js') + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
