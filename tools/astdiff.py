#!/usr/bin/env python3
"""두 빌드 결과(index.html)의 코드가 '뜻으로' 같은지 비교한다 — 옮기기·이름 정리만 한 PR 검증용.
class G의 메서드는 이름별로, 그 밖의 최상위 문장은 이름(const/let/function/class)이나 순서별로
주석·공백을 뺀 본문을 비교한다. 메서드가 다른 파일로 옮겨져도 본문이 같으면 같다고 본다.
사용: python3 tools/astdiff.py 전 후
      전·후 = index.html 경로 또는 git 커밋(그 커밋의 index.html). 예: python3 tools/astdiff.py main HEAD
      python3 tools/astdiff.py 전 후 --allow-gone 이름…   지운다고 계획한 이름(G.이름 또는 이름)은 '없어짐'이어도 통과
출력: '같음 …' 한 줄(종료 코드 0) 또는 다른 이름 목록(종료 코드 1). 파이썬만 씀(노드 불필요).
"""
import hashlib, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ID = re.compile(r'[\w$]')
RX_BEFORE = set('(,=:[!&|?{};+-*%<>~^') | {''}


def load(arg):
    if os.path.isfile(arg):
        return open(arg, encoding='utf-8').read()
    try:
        return subprocess.run(['git', 'show', f'{arg}:index.html'], cwd=ROOT, check=True,
                              capture_output=True).stdout.decode('utf-8')
    except subprocess.CalledProcessError:
        sys.exit(f'읽을 수 없음: {arg} (파일 경로나 index.html이 있는 git 커밋이어야 함)')


def tokens(src):
    """JS를 훑어 (조각, 괄호 깊이 변화) 대신, 주석을 빼고 공백을 줄인 문자열과
    각 출력 위치의 중괄호 깊이를 돌려준다. 문자열·템플릿·정규식 안은 그대로 둔다."""
    out, depth = [], []          # out: 출력 문자 목록, depth: 그 문자를 쓴 뒤의 깊이
    d, i, n = 0, 0, len(src)
    tpl = []                     # 템플릿 `${` 안에서 들어간 깊이 스택
    last = ''                    # 마지막 의미 있는 문자(정규식 판단용)
    pend_space = False

    def emit(s):
        nonlocal pend_space, last
        if pend_space and out and ID.match(out[-1][-1]) and ID.match(s[0]):
            out.append(' '); depth.append(d)
        pend_space = False
        out.append(s); depth.append(d)
        last = s[-1]

    def read_str(j, q):
        k = j + 1
        while k < n and src[k] != q:
            k += 2 if src[k] == '\\' else 1
        return k + 1

    def read_tpl(j):
        # j는 ` 또는 }(템플릿 재개) 다음 위치를 가리킴. 끝 ` 또는 ${ 를 찾는다
        k = j
        while k < n:
            c = src[k]
            if c == '\\': k += 2; continue
            if c == '`': return k + 1, False
            if c == '$' and k + 1 < n and src[k + 1] == '{': return k + 2, True
            k += 1
        return n, False

    while i < n:
        c = src[i]
        if c in ' \t\r\n':
            pend_space = True; i += 1; continue
        if c == '/' and i + 1 < n and src[i + 1] == '/':
            j = src.find('\n', i); i = n if j < 0 else j; pend_space = True; continue
        if c == '/' and i + 1 < n and src[i + 1] == '*':
            j = src.find('*/', i + 2); i = n if j < 0 else j + 2; pend_space = True; continue
        if c in '\'"':
            j = read_str(i, c); emit(src[i:j]); i = j; continue
        if c == '`':
            j, opened = read_tpl(i + 1); emit(src[i:j]); i = j
            if opened: tpl.append(d)
            continue
        if c == '/' and (last in RX_BEFORE or (out and out[-1] in ('return', 'typeof'))):
            k, cls = i + 1, False
            while k < n:
                ch = src[k]
                if ch == '\\': k += 2; continue
                if ch == '[': cls = True
                elif ch == ']': cls = False
                elif ch == '/' and not cls: break
                elif ch == '\n': break
                k += 1
            k += 1
            while k < n and ID.match(src[k]): k += 1
            emit(src[i:k]); i = k; continue
        if c == '{':
            d += 1; emit(c); i += 1; continue
        if c == '}':
            if tpl and tpl[-1] == d:
                tpl.pop()
                j, opened = read_tpl(i + 1); emit(src[i:j]); i = j
                if opened: tpl.append(d)
                continue
            d -= 1; emit(c); i += 1; continue
        if ID.match(c):
            j = i
            while j < n and ID.match(src[j]): j += 1
            emit(src[i:j]); i = j; continue
        emit(c); i += 1
    return out, depth


def split_top(out, depth, base=0):
    """깊이 base에서 끝나는 문장 단위로 나눈다(';' 또는 base로 돌아오는 '}')."""
    parts, cur = [], []
    for s, d in zip(out, depth):
        if not cur and s in (';', ' '): continue
        cur.append(s)
        if d == base and (s == ';' or (s == '}' and len(cur) > 1)):
            parts.append(''.join(cur)); cur = []
    if cur: parts.append(''.join(cur))
    return parts


def h(s):
    return hashlib.sha1(s.encode('utf-8')).hexdigest()[:12]


def scripts(html):
    tags = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', html, re.S)
    outside = re.sub(r'<script(?![^>]*\bsrc=)[^>]*>.*?</script>', '<script/>', html, flags=re.S)
    return tags, re.sub(r'\s+', ' ', outside).strip()


def analyze(html):
    js, outside = scripts(html)
    res = {'HTML(스크립트 밖)': h(outside)}
    seen = {}
    def put(key, body):
        k = key
        if k in res:
            seen[key] = seen.get(key, 1) + 1; k = f'{key}#{seen[key]}'
        res[k] = h(body)
    for si, code in enumerate(js):
        m = re.search(r'\bclass G extends Phaser\.Scene\s*\{', code)
        pieces = [(code, None)]
        if m:
            out, dep = tokens(code[m.end():])
            # class G 몸체 = 깊이 -1로 떨어지기 전까지
            end = next((i for i, d in enumerate(dep) if d < 0), len(dep))
            for mem in split_top(out[:end], dep[:end]):
                nm = re.match(r'(?:static |async |get |set )?\*?([\w$]+)\(', mem)
                put('G.' + (nm.group(1) if nm else mem[:40]), mem)
            tail_out, tail_dep = out[end + 1:], [d + 1 for d in dep[end + 1:]]
            pieces = [(code[:m.start()], None), (None, (tail_out, tail_dep))]
        for txt, tk in pieces:
            o, dp = tokens(txt) if txt is not None else tk
            for st in split_top(o, dp):
                nm = re.match(r'(?:const |let |var |function |class )\*?([\w$]+)', st)
                put(f'script{si}:' + (nm.group(1) if nm else 'IIFE·문장'), st)
    return res


def main():
    av = sys.argv[1:]
    allow = set()
    if '--allow-gone' in av:
        i = av.index('--allow-gone'); allow = {x if '.' in x or ':' in x else 'G.' + x for x in av[i + 1:]}; av = av[:i]
    if len(av) != 2:
        sys.exit(__doc__)
    a, b = analyze(load(av[0])), analyze(load(av[1]))
    gone = sorted(set(a) - set(b) - allow); new = sorted(set(b) - set(a))
    missing = sorted(allow - (set(a) - set(b)))
    if missing: print('허용했지만 없어지지 않음: ' + ' '.join(missing))
    diff = sorted(k for k in set(a) & set(b) if a[k] != b[k])
    nm = sum(1 for k in a if k.startswith('G.'))
    if not (gone or new or diff or missing):
        if allow: print(f'지운 것 {len(allow)}개 말고 같음'); return
        print(f'같음 · G 메서드 {nm}개 · 최상위 문장 {len(a) - nm}개'); return
    for t, l in (('바뀜', diff), ('없어짐', gone), ('새로 생김', new)):
        if l: print(f'{t} {len(l)}: ' + ' '.join(l))
    sys.exit(1)


if __name__ == '__main__':
    main()
