#!/usr/bin/env python3
"""호출 해결 검사(토큰 0): 코드가 부르는 this.이름(…) / G.prototype 이름이 실제로 정의돼 있는지.
메서드를 지우거나 옮긴 뒤, 실행하지 않은 분기에서 터질 '없는 메서드 호출'을 시험 전에 잡는다.
사용: python3 tools/callcheck.py   (끝 코드 1이면 못 찾는 이름 있음)
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dupcheck import method_defs, SRC

# Phaser.Scene이 직접 가진 함수 (this.xxx( 로 불리는 것)
PHASER = {'constructor'}
CALL = re.compile(r'\bthis\.([A-Za-z_$][\w$]*)\(')
FIELD = re.compile(r'\bthis\.([A-Za-z_$][\w$]*)\s*=[^=]')


def main():
    defined = set(method_defs())
    files = []
    for root, _, fs in os.walk(SRC):
        for f in fs:
            if f.endswith('.js'): files.append(os.path.join(root, f))
    fields, calls, hooked = set(), {}, set()
    for p in sorted(files):
        t = open(p, encoding='utf-8').read()
        rel = os.path.relpath(p, SRC)
        in_class = rel.startswith('scene/') or rel.startswith('hooks/')
        hooked |= set(re.findall(r"\bW\(\s*'(\w+)'", t)) | set(re.findall(r'\bP\.(\w+)\s*=\s*function', t))
        for m in FIELD.finditer(t): fields.add(m.group(1))
        if not in_class: continue
        for i, ln in enumerate(t.split('\n'), 1):
            s = ln.strip()
            if s.startswith('//'): continue
            for m in CALL.finditer(ln):
                calls.setdefault(m.group(1), []).append(f'{rel}:{i}')
    bad = {}
    for n, where in calls.items():
        if n in defined or n in hooked or n in PHASER: continue
        # 필드에 함수를 담아 부르는 경우(this.fn = () => …)는 정의된 것으로 본다
        if n in fields: continue
        bad[n] = where
    print(f'호출 이름 {len(calls)}개 · 정의 {len(defined)}개 · 훅 {len(hooked)}개')
    if bad:
        for n, w in sorted(bad.items()):
            print(f'✗ 정의 없음 this.{n}() ← {", ".join(w[:3])}{" …" if len(w) > 3 else ""}')
        sys.exit(1)
    print('모든 this.이름() 호출이 정의돼 있음')


if __name__ == '__main__':
    main()
