#!/usr/bin/env python3
"""다시 정의된 메서드 검사 — 두 대화가 같은 메서드를 각각 덮어쓰면 git 충돌 없이 한쪽이 사라진다.
비교: 갈라진 지점(merge-base) · 최신 main · 이 브랜치(작업 트리)의 index.html에서 메서드 정의 수.
사용: python3 tools/dupcheck.py [기준 브랜치=origin/main]
"""
import re, subprocess, sys
from collections import Counter

base_ref = sys.argv[1] if len(sys.argv) > 1 else 'origin/main'
DEF = re.compile(r'^ ([A-Za-z_$][\w$]*)\([^)]*\)\{', re.M)
SKIP = {'if', 'for', 'while', 'switch', 'catch', 'function'}

def counts(text):
    a = text.find('class G extends Phaser.Scene{'); b = text.find('\n}\n', a) if a >= 0 else -1
    if a >= 0 and b > a: text = text[a:b]
    return Counter(n for n in DEF.findall(text) if n not in SKIP)

def show(ref):
    return subprocess.run(['git', 'show', f'{ref}:index.html'], capture_output=True, text=True, check=True).stdout

subprocess.run(['git', 'fetch', '-q', 'origin'], check=False)
mb = subprocess.run(['git', 'merge-base', base_ref, 'HEAD'], capture_output=True, text=True, check=True).stdout.strip()
B, M = counts(show(mb)), counts(show(base_ref))
H = counts(open('index.html', encoding='utf-8').read())

mine = {n for n in H if H[n] > B.get(n, 0)}
theirs = {n for n in M if M[n] > B.get(n, 0)}
both = sorted(mine & theirs)
print(f'이 브랜치에서 새로 (다시) 정의: {", ".join(sorted(mine)) or "없음"}')
print(f'{base_ref}에서 새로 (다시) 정의: {", ".join(sorted(theirs)) or "없음"}')
if both:
    print('⚠ 양쪽이 모두 다시 정의한 메서드 — 나중 정의만 살아남는다. 두 수정을 하나로 합칠 것:', ', '.join(both))
    sys.exit(1)
print('겹치는 다시 정의 없음')
