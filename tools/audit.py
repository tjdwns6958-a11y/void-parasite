#!/usr/bin/env python3
"""정리 계측 — 문서·코드의 '읽는 비용'과 정리 후보를 숫자로 잰다(LLM 토큰 0, 수 초).
진단 에이전트(doc-economy-reviewer·code-structure-reviewer)는 이 출력을 받아 '판단'만 한다(다시 재지 않음).
사용: python3 tools/audit.py              요약(경고만 자세히, 약 30줄)
      python3 tools/audit.py --gate       관문: '막음' 항목 + tasks/codemap/dupcheck + index.html이 src 빌드와 같은지. 실패면 종료 코드 1
      python3 tools/audit.py --gate --base REF [--allow-gone 이름…]   + astdiff(REF ↔ 지금): 지운다고 적은 이름 말고는 '같음'이어야 통과
      python3 tools/audit.py --base REF   REF(커밋·브랜치) 대비 전→후 숫자(정리 PR 설명에 붙임)
      python3 tools/audit.py --full       후보 목록을 자르지 않고 모두
      python3 tools/audit.py --if-removed 이름…   그 메서드들을 지우면(부르는 분기도 지운다고 보고) 함께 고아가 되는 메서드
예산은 BUDGET 표 하나에서 고친다. '막음'은 넘으면 --gate 실패, '경고'는 알리기만.
"""
import os, re, subprocess, sys, tempfile
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 역할별 시작 때 읽는 문서(CLAUDE.md 역할표 · 역할 문서 '시작할 때'와 맞출 것)
# 시작 읽기 = 이 문서들 + 늘 읽히는 스킬 설명(.claude/skills/*/SKILL.md 머리말 description) 합계
SKILLS = '.claude/skills'
ROLE_START = {
    'implementer': ['CLAUDE.md', SKILLS + '/vp-start/SKILL.md', 'docs/roles/implementer.md'],
    'pm': ['CLAUDE.md', SKILLS + '/vp-start/SKILL.md', 'docs/roles/pm.md'],
    'art-director': ['CLAUDE.md', SKILLS + '/vp-start/SKILL.md', 'docs/art/RULES_ART.md', 'docs/art/HANDOFF_ART.md'],
}
# 이름: (한도, '막음'|'경고')
BUDGET = {
    'CLAUDE.md 바이트': (3072, '막음'),
    '스킬 설명 합계': (2600, '경고'),          # 모든 대화가 늘 읽음 — 스킬 하나 설명은 짧게
    '스킬 본문 최대': (6000, '경고'),          # 스킬 하나를 쓸 때 읽는 양
    '시작 읽기 implementer': (12000, '경고'),
    '시작 읽기 pm': (10000, '경고'),
    '시작 읽기 art-director': (12000, '경고'),
    '깨진 경로': (0, '막음'),
    '빈 파일': (0, '막음'),
    '낡은 버전 표기': (0, '경고'),
    '2,000줄 넘는 파일': (0, '경고'),
    '300줄 넘는 메서드': (0, '경고'),
    '죽은 메서드 후보': (0, '경고'),
}
LIFE = {'constructor', 'preload', 'init', 'create', 'update'}
DEF = re.compile(r'^  (?:async )?([A-Za-z_$][\w$]*)\([^\n]*\)\s*\{\s*$')
KW = {'if', 'for', 'while', 'switch', 'catch', 'function', 'with'}
PATHREF = re.compile(r'`((?:\.claude|docs|tools|src|assets|archive|dev)/[\w./가-힣-]+|[A-Z_]+\.md)`')


def rd(root, rel):
    try: return open(os.path.join(root, rel), encoding='utf-8').read()
    except (FileNotFoundError, UnicodeDecodeError): return ''


def md_files(root):
    out = []
    for d, ds, fs in os.walk(root):
        rel = os.path.relpath(d, root)
        ds[:] = [x for x in ds if not x.startswith('.') or x == '.claude']
        if rel.split(os.sep)[0] in ('archive', 'node_modules', 'dist') or re.match(r'docs/v\d', rel.replace(os.sep, '/')):
            ds[:] = []; continue
        out += [os.path.normpath(os.path.join(rel, f)).replace(os.sep, '/') for f in fs if f.endswith('.md')]
    return sorted(out)


def order(root):
    out, inside = [], False
    for ln in rd(root, 'src/order.txt').splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#'): continue
        if ln.startswith('!class'): inside = True; continue
        if ln == '!end': inside = False; continue
        out.append(('src/' + ln, inside))
    return out


def skills(root):
    """(이름, 설명 바이트, 본문 바이트) — 설명은 늘 읽히고 본문은 쓸 때만."""
    out, d = [], os.path.join(root, SKILLS)
    for n in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        t = rd(root, f'{SKILLS}/{n}/SKILL.md')
        m = re.search(r'^description:\s*(.+)$', t, re.M)
        out.append((n, len(m.group(1).encode()) if m else 0, len(t.encode())))
    return out


def collect(root):
    r = {}
    # ---- 문서
    r['CLAUDE.md 바이트'] = len(rd(root, 'CLAUDE.md').encode())
    sk = skills(root)
    r['스킬 수'] = len(sk)
    r['스킬 설명 합계'] = sum(x[1] for x in sk)
    r['스킬 본문 최대'] = max([x[2] for x in sk] or [0])
    for role, fs in ROLE_START.items():
        r['시작 읽기 ' + role] = sum(len(rd(root, f).encode()) for f in fs) + r['스킬 설명 합계']
    mds = md_files(root)
    broken = []
    names = set()
    for d, ds, fs in os.walk(root):
        ds[:] = [x for x in ds if x not in ('.git', 'node_modules')]
        names.update(fs)
    for f in mds:
        if f.startswith(('docs/tasks/', 'docs/sim/', 'docs/tests/')) or f == 'DEVLOG.md' or re.search(r'_v\d+\.md$', f):
            continue   # 카드·기록·버전 스냅숏은 그때의 경로를 남김
        for m in PATHREF.finditer(rd(root, f)):
            p = m.group(1).rstrip('/.')
            if p.endswith('/out') or any(c in p for c in '*<>') or re.search(r'v?NNN|vNNN|\.\.\.|…', p): continue
            if '/' not in p and p in names: continue          # 파일 이름만 적은 것은 어딘가 있으면 됨
            if not (os.path.exists(os.path.join(root, p)) or os.path.exists(os.path.join(root, os.path.dirname(f), p))):
                broken.append(f'{f}: {p}')
    r['깨진 경로'] = sorted(set(broken))
    # 스크립트 실수로 문서·소스가 0바이트가 된 일(2026-12-02 WORKING.md)을 막는다
    tracked = subprocess.run(['git', 'ls-files'], cwd=root, capture_output=True, text=True).stdout.split('\n')
    r['빈 파일'] = [f for f in tracked if f and f.endswith(('.md', '.js', '.py', '.txt', '.html')) and os.path.isfile(os.path.join(root, f)) and os.path.getsize(os.path.join(root, f)) == 0]
    ver = re.search(r"VP_VER = '(v\d+)'", rd(root, 'src/boot.js'))
    ver = ver.group(1) if ver else '?'
    stale = []
    for f in ['docs/roles/implementer.md', 'docs/roles/pm.md', 'HANDOFF.md', 'docs/art/HANDOFF_ART.md']:
        for i, ln in enumerate(rd(root, f).splitlines(), 1):
            for v in re.findall(r'(?:코드|main)[^|\n]{0,12}?\*{0,2}v(\d{2,3})\b', ln):
                if 'v' + v != ver: stale.append(f'{f}:{i} v{v} (지금 {ver})')
    r['낡은 버전 표기'] = stale
    longl = {}
    for role, fs in ROLE_START.items():
        for f in fs:
            n = sum(1 for ln in rd(root, f).splitlines() if len(ln) > 300)
            if n: longl[f] = n
    r['긴 줄(300자+) 시작 문서'] = [f'{f} {n}줄' for f, n in sorted(longl.items())]
    big = [(len(rd(root, f).encode()), f) for f in mds]
    r['큰 문서(15KB+)'] = [f'{f} {b // 1024}KB' for b, f in sorted(big, reverse=True) if b > 15000]
    # 같은 규칙이 여러 문서에(한 곳 원칙)
    rules = {'예시 3안': r'3안', 'WORKING.md 예약': r'WORKING\.md', 'void-parasite 환경': r'void-parasite`? ?환경|환경 `?void-parasite', '머지 주체': r'직접 머지|PM이 머지|총괄이 직접'}
    dup = []
    for k, pat in rules.items():
        hit = [f for f in mds if not f.startswith('docs/tasks/') and f != 'DEVLOG.md' and re.search(pat, rd(root, f))]
        if len(hit) >= 4: dup.append(f'{k}: {len(hit)}곳')
    r['규칙 중복(4곳+)'] = dup
    # ---- 코드
    od = order(root)
    files = ['src/boot.js'] + [f for f, _ in od]
    lines = {f: rd(root, f).count('\n') for f in files}
    r['src 줄 수'] = sum(lines.values())
    r['2,000줄 넘는 파일'] = [f'{f} {n}' for f, n in sorted(lines.items(), key=lambda x: -x[1]) if n > 2000]
    r['1,200줄 넘는 파일'] = [f'{f} {n}' for f, n in sorted(lines.items(), key=lambda x: -x[1]) if 1200 < n <= 2000]
    meth = []   # (이름, 파일, 시작줄, 길이)
    for f, inside in od:
        if not inside: continue
        L = rd(root, f).split('\n')
        for i, ln in enumerate(L):
            m = DEF.match(ln)
            if m and m.group(1) not in KW:
                j = i + 1
                while j < len(L) and L[j] != '  }': j += 1
                meth.append((m.group(1), f, i + 1, j - i + 1))
    r['G 메서드'] = len(meth)
    big_m = sorted([x for x in meth if x[3] > 300], key=lambda x: -x[3])
    r['300줄 넘는 메서드'] = [f'{n} {ln}줄 ({f}:{s})' for n, f, s, ln in big_m]
    r['150~300줄 메서드'] = len([x for x in meth if 150 < x[3] <= 300])
    # 죽은 메서드 후보: 이름이 정의 밖 어디에도(src·tools/test) 안 나옴. 동적 호출 규칙은 산 것으로 침
    corpus = ''.join(rd(root, f) for f in files)
    for d, _, fs in os.walk(os.path.join(root, 'tools', 'test')):
        corpus += ''.join(rd(root, os.path.relpath(os.path.join(d, x), root)) for x in fs if x.endswith('.js'))
    # 호출 그래프: 산 뿌리(생명주기·동적 호출 규칙·클래스 밖 코드·훅·tools/test에 이름이 나옴)에서 닿지 않는 메서드
    names = {n for n, *_ in meth}
    body = {}
    for n, f, s, ln in meth:
        L = rd(root, f).split('\n')
        body[n] = body.get(n, '') + '\n'.join(L[s:s + ln - 1])
    ident = re.compile(r'[A-Za-z_$][\w$]*')
    outside = ''.join(rd(root, f) for f, inside in od if not inside) + rd(root, 'src/boot.js') + corpus[len(''.join(rd(root, f) for f in files)):]
    roots = {n for n in names if n in LIFE or n.endswith('AI') or n.endswith('AI2') or n.startswith('sw_')}
    roots |= names & set(ident.findall(outside))
    edges = {n: names & set(ident.findall(b)) for n, b in body.items()}
    def reach(cut=frozenset()):
        seen = set(roots) - cut; stack = list(seen)
        while stack:
            for m in edges.get(stack.pop(), ()):
                if m not in seen and m not in cut: seen.add(m); stack.append(m)
        return seen
    seen = reach()
    r['_reach'] = (reach, names)
    dead = [f'{n} ({f}:{s}, {ln}줄)' for n, f, s, ln in meth if n not in seen]
    r['죽은 메서드 후보'] = dead
    r['죽은 코드 줄 수(후보 합)'] = sum(ln for n, f, s, ln in meth if n not in seen)
    return r


def show(r, full):
    r = {k: v for k, v in r.items() if not k.startswith('_')}
    def val(v): return len(v) if isinstance(v, list) else v
    warn = []
    for k, v in r.items():
        lim = BUDGET.get(k)
        n = val(v)
        mark = ''
        if lim and isinstance(n, int) and n > lim[0]:
            mark = ' ✗막음' if lim[1] == '막음' else ' △경고'
            warn.append((k, lim[1]))
        head = f'{k}: {n}' + (f' / 한도 {lim[0]}' if lim else '') + mark
        print(head)
        if isinstance(v, list) and v:
            items = v if full else v[:6]
            for x in items: print('   ' + x)
            if len(v) > len(items): print(f'   … 외 {len(v) - len(items)}개 (--full)')
    return warn


def run(cmd):
    p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr).strip().splitlines()[-1:] or ['']


def main():
    a = sys.argv[1:]
    if '--base' in a and '--gate' not in a:
        ref = a[a.index('--base') + 1]
        tmp = tempfile.mkdtemp(prefix='vp-audit-')
        subprocess.run(['git', 'worktree', 'add', '--detach', '-q', tmp, ref], cwd=ROOT, check=True)
        try: before = collect(tmp)
        finally: subprocess.run(['git', 'worktree', 'remove', '--force', tmp], cwd=ROOT)
        after = collect(ROOT)
        print(f'| 항목 | {ref} | 지금 |\n|---|---|---|')
        for k in after:
            if k.startswith('_'): continue
            b, c = before.get(k), after[k]
            b = len(b) if isinstance(b, list) else b
            c = len(c) if isinstance(c, list) else c
            if b != c: print(f'| {k} | {b} | {c} |')
        return
    if '--if-removed' in a:
        reach, names = collect(ROOT)['_reach']
        cut = set(a[a.index('--if-removed') + 1:])
        unknown = cut - names
        orphan = sorted(reach() - reach(frozenset(cut)) - cut)
        if unknown: print('없는 메서드: ' + ' '.join(sorted(unknown)))
        print(f'함께 고아가 되는 메서드 {len(orphan)}개: ' + (' '.join(orphan) or '없음'))
        return
    warn = show(collect(ROOT), '--full' in a)
    if '--gate' in a:
        bad = [k for k, t in warn if t == '막음']
        cmds = [['python3', 'tools/tasks.py', '--check'], ['python3', 'tools/codemap.py', '--check'], ['python3', 'tools/dupcheck.py'], ['python3', 'tools/callcheck.py']]
        # 빌드 최신: 지금 src로 빌드한 결과가 커밋된 index.html과 같아야 함(빌드 안 하고 src만 고친 PR 막기)
        cmds.append(['bash', '-c', 'python3 tools/build.py >/dev/null && git diff --quiet -- index.html && echo "index.html 최신" || { echo "index.html이 src와 다름 — 빌드 결과를 커밋할 것"; exit 1; }'])
        if '--base' in a:
            cmds.append(['python3', 'tools/astdiff.py', a[a.index('--base') + 1], 'index.html'] + (['--allow-gone'] + a[a.index('--allow-gone') + 1:] if '--allow-gone' in a else []))
        for cmd in cmds:
            rc, last = run(cmd)
            label = '빌드 최신' if cmd[0] == 'bash' else ' '.join(cmd[1:3])
            print(f'{"통과" if rc == 0 else "실패"}  {label}: {last[0][:120]}')
            if rc: bad.append(cmd[1])
        print('== 관문 통과' if not bad else '== 관문 실패: ' + ', '.join(bad))
        sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
