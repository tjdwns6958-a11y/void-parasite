#!/usr/bin/env python3
"""코드 지도 만들기 — src/의 주석에서 파일별 메서드·함수 목록과 한 줄 설명을 모은다.
출력: docs/CODEMAP.md(색인·구조·명령·몬스터·생태 — 작음) + docs/codemap/<영역>.md(파일별 메서드 목록, 영역별로 나눔).
찾을 때: grep -rn "메서드이름" docs/codemap/   (통째로 읽지 않는다)
메서드 설명 = 메서드 바로 위 주석 줄. 메서드를 새로 만들면 위에 '// 한 줄 설명'을 달고 이것을 다시 돌린다.
사용: python3 tools/codemap.py          (docs/CODEMAP.md·docs/codemap/ 다시 씀)
      python3 tools/codemap.py --check  (설명 없는 메서드가 있으면 실패)
"""
import os, re, sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
DEF = re.compile(r'^  ([A-Za-z_$][\w$]*)\((.*)\) \{$')
TOP = re.compile(r'^(?:const|let|function) ([A-Za-z_$][\w$]*)')
KW = {'if', 'for', 'while', 'switch', 'catch'}


def rd(rel):
    return open(os.path.join(SRC, rel), encoding='utf-8').read()


def order():
    out, inside = [], False
    for ln in rd('order.txt').splitlines():
        ln = ln.strip()
        if not ln or ln.startswith('#'): continue
        if ln.startswith('!class'): inside = True; continue
        if ln == '!end': inside = False; continue
        out.append((ln, inside))
    return out


def comment_above(lines, i):
    j = i - 1
    if j >= 0 and lines[j].strip().startswith('//'):
        c = lines[j].strip()[2:].strip()
        if c.startswith('[G 클래스 메서드]'):
            return ''
        return c.strip('= ').strip()
    return ''


def methods(rel):
    L = rd(rel).split('\n'); out = []
    for i, ln in enumerate(L):
        m = DEF.match(ln)
        if m and m.group(1) not in KW:
            out.append((m.group(1), m.group(2), comment_above(L, i), i + 1))
    return out


def tops(rel):
    L = rd(rel).split('\n'); out = []
    for i, ln in enumerate(L):
        m = TOP.match(ln)
        if m:
            out.append((m.group(1), comment_above(L, i), i + 1))
    return out


def hooked(od):
    """훅 파일 첫 줄 '[훅] …: a, b, c'에서 메서드 이름 → 그것을 감싸는 훅 파일 이름 목록."""
    hk = {}
    for rel, inside in od:
        if not rel.startswith('hooks/'): continue
        first = rd(rel).split('\n', 1)[0]
        if '[훅]' not in first or ':' not in first: continue
        for n in first.rsplit(':', 1)[1].split(','):
            n = n.strip()
            if n: hk.setdefault(n, []).append(os.path.basename(rel)[:-3])
    return hk


def ai_states(rel, name):
    t = rd(rel)
    m = re.search(r'^  ' + name + r'\(.*?\n  \}\n', t, re.S | re.M)
    if not m: return []
    return sorted({a or b for a, b in re.findall(r"\.st\s*[!=]==?\s*'(\w+)'|\.st\s*=\s*'(\w+)'", m.group(0))})


MONSTERS = [  # 키, 이름, AI 메서드, 파일
    ('(없음)', '낫그늘', 'khaAI2', 'scene/monsters/kha.js'),
    ('rek', '땅울음', 'rekAI', 'scene/monsters/rek.js'),
    ('gna', '제르사이 유생', 'gnaAI', 'scene/monsters/gna.js'),
    ('lmp', '공허 칠성장어', 'lmpAI', 'scene/monsters/lmp.js'),
    ('vdl', '공허체(작은 공허)', 'vdlAI', 'scene/monsters/vdl.js'),
    ('spn', '산호충(2구역)', 'spnAI', 'scene/monsters/zone2.js'),
    ('lsp', '빛 포자(2구역)', 'lspAI', 'scene/monsters/zone2.js'),
    ('qn', '산호 여왕(2구역)', 'qnAI', 'scene/monsters/zone2.js'),
    ('wd', '감시자(2구역)', 'wdAI', 'scene/monsters/zone2.js'),
    ('hcr', '중간 보스 · 허기의 왕관(포식)', 'hcrAI', 'scene/bosses/hcr.js'),
    ('gdk', '중간 보스 · 정동 집게왕(갑각)', 'gdkAI', 'scene/bosses/gdk.js'),
    ('obs', '중간 보스 · 틈 너머의 관찰자 → 공허 앵무조개(공허)', 'obsAI', 'scene/bosses/obs_gap.js'),
    ('sw', '최종 보스 · 한 몸의 무리', 'swAI', 'scene/bosses/sw.js'),
]

AREAS = [  # (영역 파일, 제목, 경로 판정)
    ('scene_play', '장면 — 핵심·플레이어·진화', lambda r: re.match(r'scene/(core|player|evolve)', r)),
    ('scene_ui', '장면 — 화면·HUD·엔딩', lambda r: re.match(r'scene/(ui_|hud|dex_screen|ending)', r)),
    ('scene_world', '장면 — 생태·바닥·연출', lambda r: re.match(r'scene/(eco|floor|art_fx)', r)),
    ('monsters', '일반 몬스터 AI', lambda r: r.startswith('scene/monsters/')),
    ('bosses', '중간·최종 보스', lambda r: r.startswith('scene/bosses/')),
    ('sys_hooks', '소리·패드·도감·훅·시작', lambda r: r.startswith(('sys/', 'hooks/')) or r == 'core/main.js'),
    ('base', '설정·생태 데이터·그림·텍스처·구역 생성', lambda r: True),
]


def area(rel):
    for k, t, f in AREAS:
        if f(rel): return k


HEAD = """# 코드 지도 (CODEMAP)

> 이 파일은 `python3 tools/codemap.py`가 만든다. 손으로 고치지 말고 소스 주석을 고친 뒤 다시 돌린다.
> **이 파일은 색인이다.** 메서드 목록은 영역별 `docs/codemap/<영역>.md` — 찾을 때 `grep -rn "이름" docs/codemap/`(통째로 읽지 않는다).
> 메서드 설명 = 소스에서 메서드 바로 위 `// 한 줄 설명`. `[훅: 파일]` = `src/hooks/`의 그 파일이 이 메서드를 감싼다(동작이 메서드 본문 밖에서 더해짐).

## 구조 한눈에

- 게임 결과물은 **`index.html` 한 파일**(배포용). 직접 고치지 않는다 → `src/`를 고치고 `python3 tools/build.py`.
- `src/order.txt`가 이어 붙이는 순서. `!class` ~ `!end` 사이 파일(`src/scene/**`)은 `class G extends Phaser.Scene { … }` 몸체 조각이다(메서드만).
- 장면은 클래스 `G` 하나(`GAME.scene.scenes[0]`). 몬스터·먹이는 일반 객체이고 `this.cur`(지금 방)의 `en`(몬스터)·`food`(먹이) 배열에 있다.
- 몬스터 종류는 `m.k`(낫그늘만 `k` 없음). 매 프레임 `foe()`가 `this[m.k + 'AI'](m, dt, p)`를 부른다 → **AI 메서드 이름 = 종류 키 + `AI`**.
- 그림은 `assets/<묶음>/<키>.png`. 코드에서는 `'asset:<묶음>/<키>.png'`, 빌드 때 data URI로 들어간다.
- 훅(`src/hooks/`)은 클래스 정의 뒤에 `G.prototype` 메서드를 감싼다(소리·도감·패드 등). **순서가 중요**하므로 `order.txt` 순서를 바꾸지 않는다.
- 같은 이름의 메서드를 두 곳에 만들면 빌드가 멈춘다(`tools/dupcheck.py`).

## 명령

| 하는 일 | 명령 |
|---|---|
| 빌드 | `python3 tools/build.py` (버전 올리기: `--ver v154`) |
| 배포용 빌드 | `python3 tools/build.py --min` → `dist/index.html`(공개할 때만) |
| 표준 시험 | `tools/test/run.sh` (빌드 + 방 훑기 + 흐름 p/c/v, `ECO=1`이면 생태 10분) |
| 봇 전체 플레이 | `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` → `$OUT/rounds/태그/*.json` |
| 생태 시뮬레이션 | `node tools/test/ecosim.js index.html 시드 구역 분` |
| 장면 녹화 예시 | `tools/test/scenes/*.js` (기록은 `$OUT`, 기본 `/tmp/vp-test`) |
| 메서드 겹침 | `python3 tools/dupcheck.py` |
| 이 지도 | `python3 tools/codemap.py` |

## 몬스터

공통 필드: `x,y` 위치 · `spr` 스프라이트 · `hp/mh` 체력 · `on` 살아 있음 · `st` 상태 · `tm` 상태 남은 시간 · `cd` 공격 대기 · `lv` 레벨 · `df` 난이도 배율 · `prey` 노리는 먹이.
생태 필드: `hg` 배부름(0~100, 먹으면 오름 · 40 아래 배고파 사냥 · 70 이상 배불러 덜 쫓음) · `hid` 숨음(낫그늘) · `rest` 땅울음이 스스로 올라와 쉬는 중 · `dg` 산호충이 먹이를 소화하는 남은 시간 · `heal` 회복 중.

| 키 `m.k` | 이름 | AI 메서드 | 상태값 `m.st` (AI 안에서 쓰는 것) |
|---|---|---|---|
"""

ECO = """
## 생태

- `ECO`(생물 이름) · `ECOW`(먹이 관계 `[먹는 쪽, 먹히는 쪽]` {n}개) · `ECON`(관계 수) — `src/eco/data.js`.
  먹이 키: `fl` 개구리 · `fs` 진드기 · `fc` 결정 · `fu` 균사 · `h` 사체. 몬스터 키는 위 표.
- 화면 안: `ecoLive`(살아 있는 방의 사냥·번식) · `ecoRot`(사체가 썩음) · `ecoRemain`(죽은 개체가 사체로 남음) · `ecoNote`(관계를 처음 봤을 때 알림·도감 기록).
- 화면 밖: `ecoSimRoom(a, dt)` — 플레이어가 없는 방을 숫자로만 굴림(개체 수·먹고 먹힘).
- 판 끝: `ecoRecap`(이번 판에 본 관계 요약). 도감은 `VPDEX`(`src/sys/dex_store.js`, localStorage `vp_dex`) · 화면 `dexOpen`.

## 전역 · 저장

| 이름 | 뜻 | 파일 |
|---|---|---|
| `C` | 수치 설정(플레이어·몬스터별 `C.E` `C.R` `C.G` `C.LM` …) | `src/core/config.js` |
| `MON(k)` | 몬스터 종류 → 수치 묶음 | `src/core/config.js` |
| `LN` `LCS` `LK` `LCOST` `LMAX` `ND` | 계통(포식 p·갑각 c·공허 v) 이름·색·비용·노드 설명 | `src/core/config.js` |
| `VPS` | 소리(WebAudio 합성 효과음·배경음·음량) | `src/sys/sound.js` |
| `VPPAD` | 게임패드 → 키 입력 · 진동 | `src/sys/pad.js` |
| `VPDEX` | 생태 도감 기록 | `src/sys/dex_store.js` |
| `GAME` | Phaser.Game (`GAME.scene.scenes[0]`이 장면 G) | `src/core/main.js` |
| `VP_VER` | 버전 문자열(`<title>`과 함께 build.py가 맞춤) | `src/boot.js` |
| `vpErr(e, where)` | 오류 보고(화면 상자 + `vp_err`) | `src/boot.js` |

localStorage 키(이름을 바꾸면 플레이어 기록이 사라진다): {keys}

시험용 창 변수(페이지 init에서 설정): `__vpZ`(렌더 배율 고정) · `__vpNoSave`(저장 안 함) · `__vpNoTitle`(제목 건너뜀) · `__vpNoTree`(진화 나무 안 띄움) · `__vpCodeQ`(코드 플레이 예약) · `__vpNoAim`(조준 보조 끔) · `__vpW`/`__vpBg`(몸 음영·배경 시안 고르기).
"""


def main():
    od = order()
    hk = hooked(od)
    idx = ['## 파일 색인 (한 줄씩 · 메서드 목록은 `docs/codemap/<영역>.md`)\n\n', '- `src/boot.js` → base — 멈춤 대책·오류 보고·전체 화면·렌더 배율\n']
    for rel, inside in od:
        first = rd(rel).split('\n', 1)[0].lstrip('/ ').strip()
        if inside:
            ms = methods(rel)
            first = f'G 메서드 {len(ms)}개: '  + ' '.join(n for n, *_ in ms[:6]) + (' …' if len(ms) > 6 else '')
        elif rel.startswith('hooks/') and '[훅]' in first:
            first = '훅 — 감싸는 메서드: ' + first.rsplit(':', 1)[1].strip()
        idx.append(f'- `src/{rel}` → {area(rel)} — {first}\n')
    md = [HEAD.replace('## 구조 한눈에', ''.join(idx) + '\n## 구조 한눈에', 1)]
    for k, nm, ai, f in MONSTERS:
        md.append(f'| `{k}` | {nm} | `{ai}` (`src/{f}`) | {" ".join(ai_states(f, ai)) or "—"} |\n')
    nrel = len(re.findall(r"\['\w+',\s*'\w+'\]", rd('eco/data.js')))
    keys = sorted(set(re.findall(r"'(vp_[a-z]+)'", ''.join(rd(f) for f, _ in od) + rd('boot.js'))))
    md.append(ECO.replace('{n}', str(nrel)).replace('{keys}', ' · '.join(f'`{k}`' for k in keys)))
    parts = {k: [] for k, _, _ in AREAS}
    missing, total = [], 0
    parts['base'].append('\n### `src/boot.js` (첫 `<script>`, Phaser보다 먼저)\n\n멈춤 대책·오류 보고·전체 화면·렌더 배율.\n')
    for rel, inside in od:
        first = rd(rel).split('\n', 1)[0].lstrip('/ ').strip()
        out_ = parts[area(rel)]
        if inside:
            ms = methods(rel); total += len(ms)
            out_.append(f'\n### `src/{rel}` — G 메서드 {len(ms)}개\n\n')
            for n, args, c, ln in ms:
                if not c: missing.append(f'src/{rel}:{ln} {n}')
                h = f' [훅: {", ".join(hk[n])}]' if n in hk else ''
                out_.append(f'- `{n}({args})` — {c or "(설명 없음)"}{h}\n')
        else:
            out_.append(f'\n### `src/{rel}`\n\n{first}\n')
            ts = tops(rel)
            if rel.startswith('hooks/'):
                continue
            if ts and not rel.startswith('assets/'):
                out_.append('\n' + ' · '.join(f'`{n}`' for n, c, ln in ts) + '\n')
    md.append('\n## 영역 파일\n\n' + ''.join(f'- `docs/codemap/{k}.md` — {t}\n' for k, t, _ in AREAS))
    md.append(f'\n---\nG 메서드 {total}개 · 설명 없는 메서드 {len(missing)}개\n')
    if '--check' in sys.argv:
        if missing:
            print('설명 없는 메서드:\n' + '\n'.join(missing)); sys.exit(1)
        print(f'메서드 {total}개 모두 설명 있음'); return
    open(os.path.join(ROOT, 'docs', 'CODEMAP.md'), 'w', encoding='utf-8').write(''.join(md))
    d = os.path.join(ROOT, 'docs', 'codemap'); os.makedirs(d, exist_ok=True)
    for k, t, _ in AREAS:
        open(os.path.join(d, k + '.md'), 'w', encoding='utf-8').write(
            f'# 코드 지도 — {t}\n\n> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.\n' + ''.join(parts[k]))
    print(f'docs/CODEMAP.md + docs/codemap/ {len(AREAS)}개 · 메서드 {total}개 · 설명 없음 {len(missing)}개')


if __name__ == '__main__':
    main()
