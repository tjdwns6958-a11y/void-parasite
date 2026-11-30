#!/usr/bin/env python3
"""v130 -> v131: 생태 특성 다시 정의 + 광물 성장체(옛 결정 나무) 새 디자인 + 배경 변형·움직임
- 광물: 바닥과 같은 바위가 솟고 안에서 빛나는 어두운 결정(작은 것 4가지·큰 것 2가지, tools/v116_sdf/mineral.py) · 흔들림 대신 빛 맥박 · 바닥으로 뻗는 결정 맥 · 빛 알갱이
- 바위: 무더기마다 색을 조금씩 다르게
- 특성: 낫그늘 배부르면 쉼(공격성 ↓, 소화 거품) · 낫그늘끼리 거리 둠(영역) · 칠성장어 한 입 물고 소용돌이로 달아남 · 낫그늘을 피함 · 개구리 진드기 없으면 연못으로 돌아감 · 울음주머니 · 진드기 균사 덮인 사체로 모임
- 몬스터 소개 글에 생태 특성
사용: python3 dev/v131/v131_patch.py index.html"""
import sys, os, base64, re
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v130</title>', '<title>공허 기생충 v131</title>')
rep("window.VP_VER='v130';", "window.VP_VER='v131';")
K = ['tree0', 'tree1', 'tree2', 'tree3', 'wtree', 'wtree2']
d = {k: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(H, 'img', k + '.png'), 'rb').read()).decode() for k in K}
js = 'const V131I={' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + '};window.__v131Im={};for(const k in V131I){const im=new Image();im.src=V131I[k];__v131Im[k]=im}\n'
js += "function v131Tex(s){const L=window.__v131Im||{};for(const k in L){const im=L[k];if(!im.complete||!im.naturalWidth)continue;if(s.textures.exists(k)){if(s.textures.get(k).__v131)continue;s.textures.remove(k)}const t=s.textures.addImage(k,im);t.setFilter(Phaser.Textures.FilterMode.NEAREST);t.__v131=t.__v128=t.__v127=t.__v125=t.__v124=t.__v116=1}}\n"
rep("function v116Tex(s){", js + "function v116Tex(s){")
rep("Object.values(window.__v128Im||{}));", "Object.values(window.__v128Im||{}),Object.values(window.__v131Im||{}));")
rep("v127Tex(this);v128Tex(this);", "v127Tex(this);v128Tex(this);v131Tex(this);")
# 광물 배치: 흔들림 → 빛 맥박 + 결정 맥
i0 = s.index("if(w==2){const im=this.add.image((ac+1)*T,(ar+2)*T-2,'wtree')")
i1 = s.index("else if(w==1)cs.forEach(([c,r],i)=>{const im=this.add.image((c+.5)*T,(r+1)*T-2,'tree'", i0)
i2 = s.index("ease:'Sine.inOut'})});", i1) + len("ease:'Sine.inOut'})});")
assert i1 - i0 < 600 and i2 - i1 < 500
s = s[:i0] + "if(w==2)this.minBig((ac+1)*T,(ar+2)*T-2,g);\n   else if(w==1)cs.forEach(([c,r],i)=>this.minSmall((c+.5)*T,(r+1)*T-2,g,i,r));" + s[i2:]
rep("this.v117Frame(a);this.ecoBg(a);", "this.minPts=[];this.v117Frame(a);this.ecoBg(a);")
# 바위 무더기마다 색 조금씩
rep("this.dec.push(this.add.image(ac*T,ar*T,key).setOrigin(0).setDepth(2))", "this.dec.push(this.add.image(ac*T,ar*T,key).setOrigin(0).setDepth(2).setTint([0xffffff,0xf0eeff,0xe6f0ff,0xfff2f8,0xeef8ff][g%5]))")
# 낫그늘: 배부르면(85 이상) 공격성 크게 ↓
rep("hg>=70?.6:1", "hg>=85?.3:hg>=70?.6:1")
# 낫그늘 영역: 다른 낫그늘 가까이 오면 떨어짐
rep("m.wa=(m.wa??Math.random()*6.283)+(Math.random()-.5)*2.4", "m.wa=(m.wa??Math.random()*6.283)+(Math.random()-.5)*2.4;{const ok=this.cur.en.find(o=>o!==m&&o.on&&!o.k&&Math.hypot(o.x-m.x,o.y-m.y)<80);if(ok)m.wa=Math.atan2(m.y-ok.y,m.x-ok.x)}")
# 칠성장어: 한 입 물고 소용돌이(집) 쪽으로 달아남 + 낫그늘을 피함
rep("this.lmpBite(m);m.st='flee';m.tm=2.2+Math.random()*.8;m.cd=4.5;m.fa=Math.atan2(-dy,-dx)", "this.lmpBite(m);m.st='flee';m.tm=2.6+Math.random()*.8;m.cd=5.5;m.fa=this.lmpHome(m);if(!this.lmpRunSeen){this.lmpRunSeen=1;this.dtx(m.x,m.y-20,'칠성장어가 한 입 물고 소용돌이로 달아난다','#c8b8ff')}")
rep("else if(m.cd<=0){m.ecT=(m.ecT||0)-dt;if(m.ecT<=0){m.ecT=1.2;", "else if((()=>{const pr=this.cur.en.find(o=>o.on&&!o.k&&o.spr&&Math.hypot(o.x-m.x,o.y-m.y)<90);if(pr){m.st='flee';m.tm=1.4;m.fa=Math.atan2(m.y-pr.y,m.x-pr.x);return 1}return 0})()){}else if(m.cd<=0){m.ecT=(m.ecT||0)-dt;if(m.ecT<=0){m.ecT=1.2;")
# 개구리: 진드기 없으면 연못으로
rep(":(f.mt=this.ecoMite(f,95))?Math.atan2(f.mt.y-f.y,f.mt.x-f.x):Math.random()*6.283;", ":(f.mt=this.ecoMite(f,95))?Math.atan2(f.mt.y-f.y,f.mt.x-f.x):this.frogHome(f);", 2)
# 진드기: 균사 덮인 사체 쪽으로
rep("if(f.go)f.hd=(f.hd??Math.random()*6.283)+(Math.random()-.5)*1.4}", "if(f.go){f.hd=(f.hd??Math.random()*6.283)+(Math.random()-.5)*1.4;const fu=Math.random()<.6&&this.ecoFuNear(f);if(fu)f.hd=Math.atan2(fu.y-f.y,fu.x-f.x)}}", 2)
# 매 프레임
rep("this.regen(dt);this.ecoU(dt);", "this.regen(dt);this.ecoU(dt);this.v131U(dt);")
# 몬스터 소개 글: 생태 특성
rep("kha:['낫그늘','덤불·나무에 숨어 기다린다 · 붉은 부채꼴 = 할퀴기 · 바닥 발톱 자국 = 도약']", "kha:['낫그늘','덤불·광물 뒤에 숨어 기다리는 사냥꾼 · 개구리·진드기·칠성장어를 먹고 배부르면 쉰다(덜 공격) · 붉은 부채꼴 = 할퀴기 · 발톱 자국 = 도약']")
rep("rek:['땅울음','땅속에서 발소리를 듣는다 · 천천히 움직이면 못 느낀다 · 붉은 원 = 솟구치기']", "rek:['땅울음','땅속에서 발소리를 듣는 매복자 · 진드기·개구리, 굶주리면 유생·칠성장어까지 · 천천히 움직이면 못 느낀다 · 붉은 원 = 솟구치기']")
rep("gna:['제르사이 유생','결정을 먹는 순한 유생 · 잡으면 체력과 무기물']", "gna:['제르사이 유생','결정을 갉아 먹는 순한 유생 · 놀라면 몸을 말고 무리에 알린다 · 땅울음의 먹이 · 잡으면 체력과 무기물']")
rep("lmp:['공허 칠성장어','']", "lmp:['공허 칠성장어','소용돌이에 사는 흡혈 물고기 · 한 입 물고 소용돌이로 달아난다 · 진드기·개구리를 노리고 낫그늘을 피한다']")
rep("\n hud(){\n", open(os.path.join(H, 'v131_methods.js'), encoding='utf-8').read() + "\n hud(){\n")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
