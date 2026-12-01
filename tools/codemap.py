#!/usr/bin/env python3
"""docs/CODEMAP.md 만들기 — index.html의 메서드 지도(실제로 실행되는 정의 위치·크기·덮어쓴 횟수·바로 위 주석).
사용: python3 tools/codemap.py        (index.html을 고친 뒤 다시 돌린다)
"""
import re, os
from collections import Counter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
DEF = re.compile(r'^ ([A-Za-z_$][\w$]*)\([^)\n]*\)\{', re.M)
CA = s.find('class G extends Phaser.Scene{'); CB = s.find('\n}\n', CA)  # 장면 클래스 G 안만
defs = [(m.start(), m.group(1)) for m in DEF.finditer(s, CA, CB) if m.group(1) not in ('if', 'for', 'while', 'switch', 'catch', 'function')]
cnt = Counter(n for _, n in defs)
ln = lambda p: s.count('\n', 0, p) + 1
last = {}
for i, (p, n) in enumerate(defs):
    en = defs[i + 1][0] if i + 1 < len(defs) else CB
    prev = s.rfind('\n', 0, p); prev2 = s.rfind('\n', 0, prev)
    cm = s[prev2 + 1:prev].strip()
    note = ''
    m = re.match(r'^//\s*(.*)', cm)
    if m: note = m.group(1)
    if not note:
        m = re.match(r'^\s*//\s*(.*)', s[p:en].split('\n', 1)[0].split('{', 1)[1][:200])
        if m: note = m.group(1)
    last[n] = (ln(p), en - p, note[:70].replace('|', '/'))
b64 = sum(len(x) for x in re.findall(r'data:image/[a-z]+;base64,[A-Za-z0-9+/=]+', s))
dead = sum(1 for n in cnt for _ in range(cnt[n] - 1))
ver = (re.search(r"VP_VER='([^']+)'", s) or [None, '?'])[1]
L = [f'# 코드 지도 — index.html {ver} (자동 생성: `python3 tools/codemap.py`, 손으로 고치지 말 것)', '',
     f'- 파일 {len(s):,}자 · {s.count(chr(10)) + 1:,}줄 · 메서드 {len(cnt)}개 · 덮어써진 옛 정의 {dead}개(실행 안 됨) · base64 그림 {b64:,}자',
     '- 메서드 하나 보기: `python3 tools/fn.py 이름` · 문자열이 어느 메서드에 있는지: `python3 tools/fn.py --grep "문자열"`',
     '- 줄 번호는 **실제로 실행되는 마지막 정의** 기준. `정의 수`가 2 이상이면 앞의 것은 덮어써진 옛 코드다.', '',
     '| 메서드 | 줄 | 크기(자) | 정의 수 | 메모(바로 위 주석) |', '|---|---|---|---|---|']
for n in sorted(last, key=lambda k: last[k][0]):
    l, z, note = last[n]
    L.append(f'| `{n}` | {l} | {z:,} | {cnt[n]} | {note} |')
open(os.path.join(ROOT, 'docs', 'CODEMAP.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('docs/CODEMAP.md', len(last), '메서드')
