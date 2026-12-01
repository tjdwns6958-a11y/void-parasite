#!/usr/bin/env python3
"""src/ + assets/ → index.html (한 파일, 그림은 base64로 다시 넣음)

사용:
  python3 tools/build.py              # index.html 만들기
  python3 tools/build.py --ver v154   # 버전 바꾸고 만들기(<title>과 window.VP_VER를 함께 고침)
  python3 tools/build.py -o 다른.html  # 다른 곳에 만들기(시험용)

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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ver', help='새 버전(예: v154)')
    ap.add_argument('-o', '--out', default=os.path.join(ROOT, 'index.html'))
    a = ap.parse_args()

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

    html = tpl.replace('/*@boot*/\n', boot.rstrip('\n') + '\n', 1).replace('/*@game*/\n', game_code(), 1)
    html, used = inline_assets(html)
    all_png = {os.path.relpath(os.path.join(d, f), ASSETS).replace(os.sep, '/')
               for d, _, fs in os.walk(ASSETS) for f in fs if f.endswith('.png')}
    unused = sorted(all_png - used)
    write(a.out, html)
    print(f'{os.path.relpath(a.out, ROOT)} {tv.group(1)} · {len(html.encode()) / 1e6:.2f}MB · 그림 {len(used)}개'
          + (f' · 안 쓰는 그림 {len(unused)}개: {", ".join(unused[:5])}' if unused else ''))


if __name__ == '__main__':
    main()
