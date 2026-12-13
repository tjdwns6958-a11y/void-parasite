---
name: vp-art-loop
description: 공허 기생충 아트 시안 만들기·비평·저장 때 — 순서, 촬영·측정 도구, 비평 에이전트, 아트 기준
---

# 아트 한 바퀴 (아트 디렉터)

역할 규칙은 `docs/art/RULES_ART.md`, 지금 상태는 `docs/art/HANDOFF_ART.md`. 자세한 안전 규칙은 `docs/art/PIPELINE.md`.

## 한 번 도는 순서
1. 카드를 읽는다: `python3 tools/tasks.py --owner implementer --status todo`(아트 카드 ART-*), 하나는 `--id`.
2. 그림을 만든다(PIL 픽셀 생성 스크립트 또는 `sprite-artist`). 기존 그림과 해상도·명암 단계·외곽선·팔레트가 맞는지 먼저 본다. 효과음이 나는 순간의 이펙트는 소리의 길이·질감과 맞춘다.
3. 필요하면 시험본에 주입해 실제 화면을 찍는다(`tools/art/shoot.js`, 게임 파일은 그대로). 시안이 여럿이면 나란히 놓은 비교 시트를 만든다.
4. 비평을 맡긴다(아래). 지적마다 반영/미반영과 이유를 카드 `feedback`에 적는다(`adopted`는 `yes`/`no`).
5. 고치고 다시 비평한다. 요건을 만족하면 카드 `evidence`에 그림 경로를 넣고 `python3 tools/tasks.py --check`·`--index` → 커밋·push → PR → 머지(`vp-merge-release`).
6. 개발자에게 비교 그림을 파일로 보내고 한국어로 보고한다.

## 도구
- `tools/art/shoot.js <scene> <out.png> [mockJs|-] [texJson|-]` — Playwright로 `index.html`을 열어 장면 촬영. 장면: `exit` `coral` `gdk` `sw`(최종 보스 방) `swamp`(독 늪) `mine`(광맥). 환경변수 `OPT`(시안 글자, mock이 `window.__OPT`로 읽음) `SWN`(`sw` 대기 프레임) `PHASER_JS`.
- 시안 주입 mock: `docs/art/r15/mock_boss.js`(OPT=A/B/C/N), `docs/art/r17/mock_sat.js`(OPT=채도 배수). 게임 파일은 고치지 않는다.
- `tools/art/measure.py` — `bright`(가장 밝은 곳)·`redness`(R−G)·`cvd`(색각 이상 모의)·`contrast`·`sprite` 수치 측정.
- 그림 생성: `tools/art/gen_art_assets.py`(R10·R13·R14, 출력 `assets/art/`), `tools/art/gen_r15_props.py`(R15 소품, 출력 `docs/art/r15/`). 공용 함수 `tools/art/art_lib.py`.

## 환경 주의
- 작업 공간에서 cdnjs가 막혀 있다. 촬영 때 `PHASER_JS=/home/claude/work/phaser/node_modules/phaser/dist/phaser.min.js`(없으면 `npm i phaser@3.80.1` 후 `dist/phaser.min.js`). 새 세션이면 이 경로가 없을 수 있다.
- 한글 글꼴 `/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc`.
- 그림 생성: Hugging Face Spaces 그림 생성은 Claude 쪽에서 막혀 있다(2026-11-18 확인). 그림은 ① `sprite-artist`의 SDF 렌더러 시안 ② Claude 픽셀 목업 ③ 개발자가 웹에서 생성해 첨부 중 하나.

## 비평 에이전트 (`.claude/agents/` · 부르기 전 `vp-agents`)
| 에이전트 | 보는 것 |
|---|---|
| `eco-reviewer` | 살아 있는 공허 생태계로 느껴지는가, 몰입을 깨는 점 |
| `palette-auditor` | 팔레트·밝기·붉은색 사용(빨강은 피해·피에만), 수치 검증 |
| `pixel-craft-reviewer` | 해상도·명암 단계·외곽선·외톨이 점·밴딩 |
| `readability-reviewer` | 폰 크기에서 막힘/부술 것/위험/출구 구분, 색각 이상, 윤곽·충돌 범위 |
| `sprite-artist` | SDF/PIL로 그림 여러 안을 만들어 비교 시트 |
| (화면·UX) Design 플러그인 | 켜져 있으면 사용, 아니면 검토 에이전트가 대신(보고에 적는다) |

목록에 없으면(새로 만든 정의는 다음 대화부터 이름으로 불러짐) `general-purpose` 에이전트에게 해당 `.md`를 읽고 따르라고 시킨다. 비평은 한국어 400~500자, 문제 3개 이내로 받는다.

## 아트 기준 (자세한 것: `docs/art/AUDIT_v152.md` 5절)
- 판정 구역은 네모 상자로 표시하지 않고 생물·지형 모양으로 경계를 보인다.
- 공허 틈은 이어진 닫힌 그물 금지, 빛나는 비율 25~35%, 가는 심 + 옅은 번짐, 웅덩이는 한 화면 2~4곳.
- 빨강은 들어오는 피해·피에만 쓴다. 출구·안내는 금색 계열.
- 보라 계열을 일관되게, 외곽선 `#0a0812`, 하이라이트는 왼쪽 위, 알갱이·점·반짝임은 절제한다.
- 보스 공격 예고(텔레그래프)보다 밝거나 눈에 띄는 소품을 두지 않는다. 화면 오른쪽 아래는 조작 버튼에 가려진다.
- 같은 그림을 반복해 깔지 않는다(크기·뒤집기·변형).
- 일반 몬스터 디자인(2026-11-23)은 `vp-game-rules`.
