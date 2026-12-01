#!/usr/bin/env python3
"""v137 -> v138: 기본 진드기 등에 아주 조금 — 등 가운데 낮은 능선(몸과 한 덩어리로 녹아듦, 테두리 없음). 시안 dev/v138/back_opts.png(C 채택)
그림 dev/v138/img — tools/v116_sdf/mite4.py (같은 키, 같은 크기)
사용: python3 dev/v138/v138_patch.py index.html"""
import sys, os, base64
P = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
H = os.path.dirname(os.path.abspath(__file__))
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s = s.replace(old, new)
rep('<title>공허 기생충 v137</title>', '<title>공허 기생충 v138</title>')
rep("window.VP_VER='v137';", "window.VP_VER='v138';")
K = ['f_s','f_s_a','f_s_b','f_s2','f_s2_a','f_s2_b','f_s3','f_s3_a','f_s3_b']
d = {k: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(H, 'img', k + '.png'), 'rb').read()).decode() for k in K}
i0 = s.index('const V137I={'); i1 = s.index('};', i0)
s = s[:i0] + 'const V137I={' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + s[i1:]
open(P, 'w', encoding='utf-8').write(s)
print('ok', P)
