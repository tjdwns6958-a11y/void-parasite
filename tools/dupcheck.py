#!/usr/bin/env python3
"""G 클래스 메서드 이름 겹침 검사 — 같은 이름을 두 번 정의하면 뒤의 것만 살아남아 앞 수정이 조용히 사라진다.
src/order.txt의 '!class' ~ '!end' 사이 파일(src/scene/**)에서 메서드 정의(들여쓰기 2칸 + 이름(…) {)를 모아 겹치는 이름을 알린다.
훅(src/hooks/)이 감싸거나 붙이는 이름도 함께 보여 준다. tools/build.py도 빌드할 때 같은 검사를 한다.
사용: python3 tools/dupcheck.py
"""
import os, re, sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
DEF = re.compile(r'^  (?:async )?([A-Za-z_$][\w$]*)\s*\([^\n]*\)\s*\{\s*$', re.M)
KW = {'if', 'for', 'while', 'switch', 'catch', 'function', 'with'}


def class_files():
    out, inside = [], False
    for ln in open(os.path.join(SRC, 'order.txt'), encoding='utf-8'):
        ln = ln.strip()
        if ln.startswith('!class'): inside = True
        elif ln == '!end': inside = False
        elif inside and ln and not ln.startswith('#'): out.append(ln)
    return out


def method_defs():
    where = defaultdict(list)
    for f in class_files():
        for i, ln in enumerate(open(os.path.join(SRC, f), encoding='utf-8'), 1):
            m = DEF.match(ln)
            if m and m.group(1) not in KW:
                where[m.group(1)].append(f'src/{f}:{i}')
    return where


def dups():
    return {k: v for k, v in method_defs().items() if len(v) > 1}


if __name__ == '__main__':
    d = dups()
    hooked = defaultdict(list)
    for f in sorted(os.listdir(os.path.join(SRC, 'hooks'))):
        t = open(os.path.join(SRC, 'hooks', f), encoding='utf-8').read()
        for n in set(re.findall(r"\bW\(\s*'(\w+)'", t) + re.findall(r'\bP\.(\w+)\s*=\s*function', t)):
            hooked[n].append(f)
    print(f'메서드 {len(method_defs())}개 · 훅이 감싸거나 붙이는 이름 {len(hooked)}개')
    if d:
        for k, v in sorted(d.items()):
            print(f'⚠ 겹침 {k}: ' + ', '.join(v))
        sys.exit(1)
    print('겹치는 메서드 없음')
