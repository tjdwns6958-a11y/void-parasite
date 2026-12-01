#!/usr/bin/env python3
"""index.html에서 메서드 하나만 꺼내 보기 — 실제로 실행되는 마지막 정의만, 긴 줄은 잘라서.
사용:
  python3 tools/fn.py pz                 # pz()의 마지막(실제) 정의
  python3 tools/fn.py pz --all           # 덮어써진 옛 정의 위치까지
  python3 tools/fn.py pz --width 400     # 한 줄 최대 글자 수(기본 300)
  python3 tools/fn.py --grep '중앙에 1초' # 문자열이 들어 있는 메서드 이름·줄 번호만
"""
import re, sys, argparse
ap = argparse.ArgumentParser(); ap.add_argument('name', nargs='?'); ap.add_argument('--all', action='store_true')
ap.add_argument('--width', type=int, default=300); ap.add_argument('--grep'); ap.add_argument('--file', default='index.html')
a = ap.parse_args()
s = open(a.file, encoding='utf-8').read()
DEF = re.compile(r'^ ([A-Za-z_$][\w$]*)\([^)\n]*\)\{', re.M)
CA = s.find('class G extends Phaser.Scene{'); CB = s.find('\n}\n', CA)  # 장면 클래스 G 안만
defs = [(m.start(), m.group(1)) for m in DEF.finditer(s, CA, CB) if m.group(1) not in ('if', 'for', 'while', 'switch', 'catch', 'function')]
def span(i):
    st = defs[i][0]; en = defs[i + 1][0] if i + 1 < len(defs) else CB
    return st, en
ln = lambda p: s.count('\n', 0, p) + 1
if a.grep:
    for m in re.finditer(re.escape(a.grep), s):
        k = max((i for i, (p, _) in enumerate(defs) if p <= m.start()), default=None)
        name = defs[k][1] if k is not None else '(클래스 밖)'
        last = max(i for i, (_, n) in enumerate(defs) if n == name) if k is not None else None
        print(f'{ln(m.start())}줄 · {name}' + ('' if k is None or k == last else '  (덮어써진 옛 정의 — 실행 안 됨)'))
    sys.exit()
if not a.name: ap.print_help(); sys.exit(1)
idx = [i for i, (_, n) in enumerate(defs) if n == a.name]
if not idx: sys.exit(f'{a.name}: 정의 없음')
if a.all and len(idx) > 1:
    print('덮어써진 옛 정의(실행 안 됨): ' + ', '.join(f'{ln(defs[i][0])}줄' for i in idx[:-1]))
st, en = span(idx[-1])
body = s[st:en].rstrip('\n')
print(f'# {a.name} — {ln(st)}줄부터 (정의 {len(idx)}개 중 마지막 = 실제로 실행됨, {len(body)}자)')
for i, line in enumerate(body.split('\n')):
    print(f'{ln(st) + i}: ' + (line if len(line) <= a.width else line[:a.width] + f' …(+{len(line) - a.width}자)'))
