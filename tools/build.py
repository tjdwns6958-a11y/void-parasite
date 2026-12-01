#!/usr/bin/env python3
"""src/ + assets/ → index.html (한 파일, 그림은 base64로 다시 넣음)

사용:
  python3 tools/build.py              # index.html 만들기
  python3 tools/build.py --ver v154   # 버전 바꾸고 만들기(<title>과 window.VP_VER를 함께 고침)
  python3 tools/build.py -o 다른.html  # 다른 곳에 만들기(시험용)
  python3 tools/build.py --min        # 배포용 dist/index.html(줄 앞 공백·주석 줄·빈 줄 제거). 시험은 보통 빌드로

구조:
  src/index.template.html  HTML·CSS 틀. /*@boot*/ 자리에 src/boot.js, /*@game*/ 자리에 order.txt 순서대로 이은 코드
  src/order.txt            파일 순서. '!class 선언' ~ '!end' 사이 파일은 class G { … } 몸체 조각(메서드만)
  assets/<묶음>/<키>.png    코드 안 'asset:<묶음>/<키>.png' 자리에 data URI로 들어감
"""
import argparse, base64, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, ASSETS = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'assets')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def write(p, t):
    with open(p, 'w', encoding='utf-8') as f:
        f.write(t)


def game_code():
    out, in_class = [], False
    for ln in read(os.path.join(SRC, 'order.txt')).splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#'):
            continue
        if ln.startswith('!class '):
            out.append(ln[7:] + '\n'); in_class = True; continue
        if ln == '!end':
            out.append('}\n'); in_class = False; continue
        p = os.path.join(SRC, ln)
        if not os.path.isfile(p):
            sys.exit(f'order.txt에 있는 파일이 없음: src/{ln}')
        out.append(read(p).rstrip('\n') + '\n')
    if in_class:
        sys.exit('order.txt: !class 다음에 !end가 없음')
    listed = {l.strip() for l in read(os.path.join(SRC, 'order.txt')).splitlines()}
    for d, _, fs in os.walk(SRC):
        for f in fs:
            rel = os.path.relpath(os.path.join(d, f), SRC).replace(os.sep, '/')
            if rel.endswith('.js') and rel != 'boot.js' and rel not in listed:
                sys.exit(f'src/{rel}이 order.txt에 없음(빠뜨리면 빌드에 안 들어감)')
    return ''.join(out)


def inline_assets(t):
    used = set()

    def rep(m):
        q, rel = m.group(1), m.group(2)
        p = os.path.join(ASSETS, rel)
        if not os.path.isfile(p):
            sys.exit(f'그림 없음: assets/{rel}')
        used.add(rel)
        with open(p, 'rb') as f:
            return q + 'data:image/png;base64,' + base64.b64encode(f.read()).decode() + q
    return re.sub(r"(['\"])asset:([^'\"]+\.png)\1", rep, t), used


def minify(js):
    """줄 앞 공백, 주석만 있는 줄, 빈 줄을 지운다. 템플릿 문자열·블록 주석 안에서 시작하는 줄은 그대로 둔다.
    문자열·주석·정규식을 구분하는 작은 스캐너로 각 줄이 어디서 시작하는지 본다."""
    out, i, n = [], 0, len(js)
    stack = []            # 'tpl' 또는 '{' (템플릿 안 ${ } 깊이)
    state = 'code'        # code | sq | dq | tpl | line | block | re | recls
    prev = '\n'          # 정규식 판단용: 마지막 의미 있는 글자
    line_start, keep_raw = 0, False

    def flush(end):
        ln = js[line_start:end]
        if keep_raw:
            out.append(ln); return
        s = ln.lstrip()
        if not s or s.startswith('//'):
            return
        out.append(s)
    while i < n:
        c = js[i]
        if c == '\n':
            if state == 'line':
                state = 'code'
            flush(i)
            line_start = i + 1
            keep_raw = state in ('tpl', 'block')
            i += 1
            continue
        if state == 'code':
            if c in '\'"':
                state = 'sq' if c == "'" else 'dq'
            elif c == '`':
                state = 'tpl'
            elif c == '/' and js.startswith('//', i):
                state = 'line'; i += 1
            elif c == '/' and js.startswith('/*', i):
                state = 'block'; i += 1
            elif c == '/' and (prev in '(,=:[!&|?{};+-*%<>~^\n' or re.search(r'\b(return|typeof|case|do|else|in|of|void)\s*$', js[max(0, i - 12):i])):
                state = 're'
            elif c == '{' and stack:
                stack.append('{')
            elif c == '}' and stack:
                if stack[-1] == 'tpl':
                    stack.pop(); state = 'tpl'
                else:
                    stack.pop()
            if not c.isspace():
                prev = c
        elif state in ('sq', 'dq'):
            if c == '\\':
                i += 1
            elif c == ("'" if state == 'sq' else '"'):
                state = 'code'; prev = c
        elif state == 'tpl':
            if c == '\\':
                i += 1
            elif c == '`':
                state = 'code'; prev = c
            elif js.startswith('${', i):
                stack.append('tpl'); state = 'code'; prev = '{'; i += 1
        elif state == 'block':
            if js.startswith('*/', i):
                state = 'code'; i += 1
        elif state in ('re', 'recls'):
            if c == '\\':
                i += 1
            elif state == 're' and c == '[':
                state = 'recls'
            elif state == 'recls' and c == ']':
                state = 're'
            elif state == 're' and c == '/':
                state = 'code'; prev = 'a'
        i += 1
    flush(n)
    return '\n'.join(out) + '\n'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ver', help='새 버전(예: v154)')
    ap.add_argument('-o', '--out')
    ap.add_argument('--min', action='store_true', help='배포용으로 줄이기(기본 출력 dist/index.html)')
    a = ap.parse_args()
    if not a.out:
        a.out = os.path.join(ROOT, 'dist', 'index.html') if a.min else os.path.join(ROOT, 'index.html')
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)

    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from dupcheck import dups
    d = dups()
    if d:
        sys.exit('같은 이름의 메서드가 두 곳에 있음(뒤의 것만 살아남음) — 하나로 합칠 것:\n'
                 + '\n'.join(f'  {k}: {", ".join(v)}' for k, v in sorted(d.items())))

    tpl, boot = read(os.path.join(SRC, 'index.template.html')), read(os.path.join(SRC, 'boot.js'))
    if a.ver:
        if not re.fullmatch(r'v\d+', a.ver):
            sys.exit('--ver 형식: v154')
        tpl = re.sub(r'(<title>공허 기생충 )v\d+(</title>)', r'\g<1>' + a.ver + r'\2', tpl)
        boot = re.sub(r"(window\.VP_VER\s*=\s*')v\d+(')", r'\g<1>' + a.ver + r'\2', boot)
        write(os.path.join(SRC, 'index.template.html'), tpl)
        write(os.path.join(SRC, 'boot.js'), boot)
    tv = re.search(r'<title>공허 기생충 (v\d+)</title>', tpl)
    bv = re.search(r"window\.VP_VER\s*=\s*'(v\d+)'", boot)
    if not tv or not bv or tv.group(1) != bv.group(1):
        sys.exit(f'버전이 맞지 않음: <title> {tv and tv.group(1)} / VP_VER {bv and bv.group(1)}')

    code = game_code()
    if a.min:
        boot, code = minify(boot), minify(code)
    html = tpl.replace('/*@boot*/\n', boot.rstrip('\n') + '\n', 1).replace('/*@game*/\n', code, 1)
    html, used = inline_assets(html)
    all_png = {os.path.relpath(os.path.join(d, f), ASSETS).replace(os.sep, '/')
               for d, _, fs in os.walk(ASSETS) for f in fs if f.endswith('.png')}
    unused = sorted(all_png - used)
    write(a.out, html)
    print(f'{os.path.relpath(a.out, ROOT)} {tv.group(1)} · {len(html.encode()) / 1e6:.2f}MB · 그림 {len(used)}개'
          + (f' · 안 쓰는 그림 {len(unused)}개: {", ".join(unused[:5])}' if unused else ''))


if __name__ == '__main__':
    main()
