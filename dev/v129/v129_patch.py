#!/usr/bin/env python3
"""v128 -> v129: 난이도 순서 맞추기 (중간 보스 < 최종 보스) + 분위기·플레이 점검 수정
손잡이(인자 키=값): SW_HPM SW_DMGM SW_CDM SW_EXM (최종 보스 체력·받는 피해·스킬 사이 쉬는 시간·여왕 노출 시간 배율)
                   HCR_HPM HCR_DMGM GDK_HPM GDK_DMGM OBS_HPM OBS_DMGM (중간 보스)
사용: python3 dev/v129/v129_patch.py index.html [키=값 ...]"""
import sys, os
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
A = dict(a.split('=') for a in sys.argv[2:])
# 기본값 = v129 채택안 (봇 human 기준: 중간 보스 Lv8 약 55% 승 < 최종 보스 Lv12 약 40% 승 — DEVLOG 114절)
K = dict(SW_HPM='1.4', SW_DMGM='1.45', SW_CDM='.85', SW_EXM='.95', HCR_HPM='.92', HCR_DMGM='.88', GDK_HPM='.97', GDK_DMGM='.88', OBS_HPM='.78', OBS_DMGM='.72')
K.update(A)
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v128</title>', '<title>공허 기생충 v129</title>')
rep("window.VP_VER='v128';", "window.VP_VER='v129';")
rep("const C3CD=1.1,C3P=.05,GDK_HPM=1.2,GDK_STUNM=1,GDK_DMGM=1.05,HCR_HPM=1.1,HCR_DMGM=1.05,OBS_HPM=.9,OBS_DMGM=.85;",
    f"const C3CD=1.1,C3P=.05,GDK_HPM={K['GDK_HPM']},GDK_STUNM=1,GDK_DMGM={K['GDK_DMGM']},HCR_HPM={K['HCR_HPM']},HCR_DMGM={K['HCR_DMGM']},OBS_HPM={K['OBS_HPM']},OBS_DMGM={K['OBS_DMGM']};\n// v129 최종 보스 손잡이: 체력 · 플레이어가 받는 피해 · 스킬 사이 쉬는 시간 · 여왕 노출 시간\nconst SW_HPM={K['SW_HPM']},SW_DMGM={K['SW_DMGM']},SW_CDM={K['SW_CDM']},SW_EXM={K['SW_EXM']};")
rep("const lv=Math.min(18,this.plv+2),MH=Math.round(760+84*this.plv);", "const lv=Math.min(18,this.plv+2),MH=Math.round((760+84*this.plv)*SW_HPM);")
rep("if(this.inv>0)return;if(this.lin.c>=2&&this.cry>0&&d>0){this.cryBlock(d,src,m);return}this.inv=.5;", "if(this.inv>0)return;if(this.swOn&&this.swOn.on)d*=SW_DMGM*Phaser.Math.Clamp(1+.03*(this.plv-12),.85,1.25);if(this.lin.c>=2&&this.cry>0&&d>0){this.cryBlock(d,src,m);return}this.inv=.5;")
rep("if(m.tm<=0){m.ex=0;m.st='idle';m.cd=m.ph==2?.6:.9}}", "if(m.tm<=0){m.ex=0;m.st='idle';m.cd=(m.ph==2?.6:.9)*SW_CDM}}")
rep("swExpose(m,t,food){if(m.MC&&--m.mcLeft<=0)this.swMcMerge(m);for(const q of m.P)q.cc=undefined;m.st='expose';m.tm=t;", "swExpose(m,t,food){if(m.MC&&--m.mcLeft<=0)this.swMcMerge(m);for(const q of m.P)q.cc=undefined;m.st='expose';m.tm=t*SW_EXM;")
# ---- 분위기 통일: 따뜻한 크림·노랑·진초록이 차가운 보라·청록 화면에서 튀던 것 ----
# 감시탑 빛줄기(크림색) → 차가운 은빛 푸른 빛
rep("c:0xfff0b0,o:28", "c:0xcfe6ff,o:28")
rep("c:m.st=='charge'?0xff4a4a:0xfff0b0", "c:m.st=='charge'?0xff4a4a:0xcfe6ff")
# 빛 포자(노란 공) → 옅은 청록 빛 (보스 '금빛'과 겹치지 않게)
rep("tex(s,'lsp',12,12,2,x=>{disc(x,6,6,5.6,'rgba(255,214,90,.22)');disc(x,6,6,4.2,'rgba(255,224,102,.45)');disc(x,6,6,2.8,'#ffd040');disc(x,6,6,1.8,'#fff4b0');x.fillStyle='#ffffff';x.fillRect(5,5,1,1);x.fillStyle='#ffcf40';",
    "tex(s,'lsp',12,12,2,x=>{disc(x,6,6,5.6,'rgba(130,220,255,.22)');disc(x,6,6,4.2,'rgba(160,232,255,.45)');disc(x,6,6,2.8,'#6fd4ff');disc(x,6,6,1.8,'#dcf6ff');x.fillStyle='#ffffff';x.fillRect(5,5,1,1);x.fillStyle='#7fdcff';")
rep("G.fillStyle(0xffe066,.16)", "G.fillStyle(0x8fdcff,.16)")
rep("lsp:0xffe066", "lsp:0x8fdcff")
# 개구리 연못·독 늪 물(진한 풀색) → 탁한 청록 물 (결정 청록과 어울리게)
rep("let c=ed?'#08140c':Dp(wx,wy)?'#123220':lip?'#3e8a46':'#205a30';if(!ed&&Math.random()<.04)c='#8ae6a0';",
    "let c=ed?'#06121a':Dp(wx,wy)?'#0f2a30':lip?'#2e6c68':'#1a4a4c';if(!ed&&Math.random()<.04)c='#7ad8d0';")
rep("disc(x,bx,by,1.4,'#4aa060');x.fillStyle='#c0ffd0';", "disc(x,bx,by,1.4,'#3a8c86');x.fillStyle='#b8f4ee';")
# 버그: 칠성장어가 물다가 갑각 반사로 죽으면(스프라이트 사라짐) 그 프레임에 setPosition에서 오류 → 남은 그리기 건너뜀
rep("  // 반투명 주기 5.2초:", "  if(!m.spr||!m.on)return;\n  // 반투명 주기 5.2초:")
open(P, 'w', encoding='utf-8').write(s)
print('ok', P, K)
