#!/usr/bin/env python3
"""역할별 작업 카드(docs/tasks/*.md) 보기·검사·목록 만들기.
사용:
  python3 tools/tasks.py                     # 전체 요약
  python3 tools/tasks.py --inbox implementer                  # 역할의 받은 일(맡은 것 + 내 검토 대기)
  python3 tools/tasks.py --owner implementer --status todo   # 구현 대화가 할 일
  python3 tools/tasks.py --review eco-reviewer               # 생태 검토가 필요한 카드
  python3 tools/tasks.py --id PM-08              # 카드 하나만 전부(--full은 걸린 카드 전부라 길다)
  python3 tools/tasks.py --check             # 필드·역할·상태·참조 검사
  python3 tools/tasks.py --index             # docs/tasks/INDEX.md 다시 만들기
"""
import argparse, glob, os, sys
try:
    import yaml
except ImportError:
    sys.exit('pyyaml 필요: pip install pyyaml')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TD = os.path.join(ROOT, 'docs', 'tasks')
ROLES = {'developer', 'art-director', 'implementer', 'pm', 'eco-reviewer', 'ux-reviewer'}
STATUS = ['needs-decision', 'todo', 'doing', 'review', 'done', 'dropped']
REQ = ['id', 'title', 'from_role', 'owner_role', 'review_roles', 'priority', 'status', 'depends_on', 'where', 'evidence', 'spec', 'acceptance', 'feedback']
ADOPT = {'yes', 'no', 'spec', 'later'}

def load():
    out = []
    for f in sorted(glob.glob(os.path.join(TD, '*.md'))):
        if os.path.basename(f) in ('README.md', 'INDEX.md'):
            continue
        t = open(f, encoding='utf-8').read()
        if not t.startswith('---\n'):
            continue
        fm, _, body = t[4:].partition('\n---\n')
        d = yaml.safe_load(fm) or {}
        d['_file'] = os.path.relpath(f, ROOT); d['_body'] = body.strip()
        out.append(d)
    return out

def check(T):
    ids = {d.get('id') for d in T}; bad = 0
    for d in T:
        e = []
        for k in REQ:
            if k not in d: e.append(f'필드 없음: {k}')
        if d.get('from_role') not in ROLES: e.append(f"from_role 이상: {d.get('from_role')}")
        if d.get('owner_role') not in ROLES: e.append(f"owner_role 이상: {d.get('owner_role')}")
        for r in d.get('review_roles') or []:
            if r not in ROLES: e.append(f'review_roles 이상: {r}')
        if d.get('status') not in STATUS: e.append(f"status 이상: {d.get('status')}")
        for x in d.get('depends_on') or []:
            if x not in ids: e.append(f'depends_on 없는 카드: {x}')
        for p in d.get('evidence') or []:
            if not os.path.exists(os.path.join(ROOT, p)): e.append(f'그림 없음: {p}')
        for fb in d.get('feedback') or []:
            if fb.get('role') not in ROLES: e.append(f"feedback.role 이상: {fb.get('role')}")
            if str(fb.get('adopted')) not in ADOPT: e.append(f"feedback.adopted 이상: {fb.get('adopted')}")
            if str(fb.get('adopted')) == 'no' and not fb.get('reason'): e.append('adopted: no 인데 reason 없음')
        if os.path.basename(d['_file'])[:-3] != d.get('id'): e.append('파일 이름과 id가 다름')
        for m in e: print(f"{d.get('id', d['_file'])}: {m}"); bad += 1
    print('검사 통과' if not bad else f'문제 {bad}개'); return bad

def row(d):
    rv = ','.join(d.get('review_roles') or []) or '-'
    dep = ','.join(d.get('depends_on') or []) or '-'
    return f"| {d['id']} | {d['priority']} | {d['status']} | {d['owner_role']} | {rv} | {dep} | {d['title']} |"

def index(T):
    order = {s: i for i, s in enumerate(STATUS)}
    T = sorted(T, key=lambda d: (order.get(d['status'], 9), d['priority'], d['id']))
    L = ['# 작업 카드 목록 (자동 생성 — 손으로 고치지 말 것: `python3 tools/tasks.py --index`)', '',
         '| id | 우선 | 상태 | 맡는 역할 | 검토 역할 | 먼저 | 제목 |', '|---|---|---|---|---|---|---|'] + [row(d) for d in T]
    open(os.path.join(TD, 'INDEX.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print('INDEX.md 갱신', len(T))

ap = argparse.ArgumentParser()
ap.add_argument('--inbox', help='역할의 받은 일: 맡은 카드(끝나지 않은 것) + 내 검토를 기다리는 카드'); ap.add_argument('--owner'); ap.add_argument('--status'); ap.add_argument('--review'); ap.add_argument('--from', dest='frm')
ap.add_argument('--check', action='store_true'); ap.add_argument('--index', action='store_true'); ap.add_argument('--full', action='store_true'); ap.add_argument('--id', help='카드 하나만 전부 보기')
a = ap.parse_args(); T = load()
if a.id:
    S = [d for d in T if d['id'] == a.id]
    if not S: sys.exit(f'카드 없음: {a.id}')
    print(yaml.safe_dump({k: v for k, v in S[0].items() if not k.startswith('_')}, allow_unicode=True, sort_keys=False, width=200)); sys.exit(0)
if a.check: sys.exit(1 if check(T) else 0)
if a.index: index(T); sys.exit(0)
if a.inbox:
    if a.inbox not in ROLES: sys.exit(f'역할 이름: {", ".join(sorted(ROLES))}')
    S = [d for d in T if (d['owner_role'] == a.inbox and d['status'] not in ('done', 'dropped'))
         or (d['status'] == 'review' and a.inbox in (d.get('review_roles') or []))]
    for d in sorted(S, key=lambda d: (d['priority'], d['id'])):
        print(row(d))
        if a.full:
            print(yaml.safe_dump({k: v for k, v in d.items() if not k.startswith('_')}, allow_unicode=True, sort_keys=False, width=200))
    print(f'{a.inbox} 받은 일 {len(S)}개'); sys.exit(0)
S = [d for d in T if (not a.owner or d['owner_role'] == a.owner) and (not a.status or d['status'] == a.status)
     and (not a.review or a.review in (d.get('review_roles') or [])) and (not a.frm or d['from_role'] == a.frm)]
for d in sorted(S, key=lambda d: (d['priority'], d['id'])):
    print(row(d))
    if a.full:
        print(yaml.safe_dump({k: v for k, v in d.items() if not k.startswith('_')}, allow_unicode=True, sort_keys=False, width=200))
print(f'{len(S)}개')
