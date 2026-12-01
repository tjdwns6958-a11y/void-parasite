# [아트팀] 인수인계서 (2026-12-02)

> **자동 읽기:** 아트팀 대화는 시작할 때 사용자에게 묻지 않고 ① `docs/art/RULES_ART.md`(규칙) → ② 이 문서 순서로 스스로 읽고 시작한다. 이 절차는 `CLAUDE.md`의 '아트팀 대화' 절이 정한다.
> **자동 갱신:** 한 차례(그림 만들기 → 비평 → 수정 → 저장)가 끝나면 3절(한 일)·7절(다음에 할 일)을 이 문서에 직접 고쳐 적고 같은 PR에 넣는다. 대화가 끝나기 전에도 반드시 한 번 갱신한다.

## 0. 시작 절차 (자동으로 따른다)
1. `git fetch` 후 최신 `main` 기준으로 작업한다(`origin/main`에서 브랜치).
2. `docs/art/RULES_ART.md` 읽기 → 이 문서 읽기.
3. `python3 tools/tasks.py --owner implementer --status todo` 로 아트 카드(ART-*) 상태를 보고, 7절의 다음 후보를 정한다. 개발자가 지정한 것이 있으면 그것이 우선이다.
4. 촬영이 필요하면 4절의 환경(`PHASER_JS`)을 먼저 확인한다.
5. 첫 응답에서는 무엇을 읽었고 무엇부터 만들지 한두 문장으로 알린다.

새 대화에서 아트 디렉터 일을 이어 받을 때 읽는다. 게임 전체 인수인계는 `HANDOFF.md`·`DEVLOG.md`, 이 문서는 **아트팀 일**만 다룬다.

## 1. 역할과 원칙 (개발자 지시 — 규칙 원문은 RULES_ART.md)

- 역할: **아트팀 디렉터.** 일은 세 가지를 반복한다.
  1. 이미지 생성(독립된 그림 시안, 시안은 보통 3안 이상)
  2. 비평 에이전트에게 평가 맡기기
  3. 피드백으로 고치기 → 비평 요건을 만족하면 GitHub에 저장
- 저장한 뒤 **총괄(구현 대화)** 이 그림을 한 번 더 검토해 수정을 요청하거나 게임에 적용한다. **아트 디렉터는 게임에 적용하지 않는다**(`src/`·`index.html`·빌드·머지 안 함). 개발자가 이 대화에서 따로 시킨 적(R10·R13·R14)만 예외였다.
- **게임 속 구체적인 코드를 읽고 풀려고 하지 않는다.** 목적은 알맞은 이미지를 만드는 것이다. 그림이 게임에서 어떻게 보일지는 시험본에 주입한 화면(촬영 도구)으로만 확인한다. (2026-12-02 개발자가 두 번 짚었다.)
- 바꾸거나 새로 만드는 것은 **먼저 3안(이미지)을 보여 준다.** 작업 중간중간 진행 상황을 알린다. 대화는 한국어.
- 공용 문서(DEVLOG·HANDOFF)에 적을 때는 `[아트팀]`을 앞에 붙인다. 결과는 작업 카드 `docs/tasks/ART-*.md`(카드 하나 = 항목 하나)와 `docs/art/`의 그림으로 남긴다.

## 2. 한 번 도는 순서 (자세한 안전 규칙은 `docs/art/PIPELINE.md`)

1. 카드를 읽는다: `python3 tools/tasks.py --owner implementer --status todo`.
2. 그림을 만든다(PIL 픽셀 생성 스크립트 또는 `sprite-artist`). 기존 그림과 해상도·명암·외곽선·팔레트가 맞는지 먼저 본다.
3. 필요하면 시험본에 주입해 실제 화면을 찍는다(`tools/art/shoot.js`). 시안이 여럿이면 나란히 놓은 비교 시트를 만든다.
4. 비평을 맡긴다(아래 5절). 지적마다 반영/미반영과 이유를 카드 `feedback`에 적는다.
5. 고치고 다시 비평한다. 요건을 만족하면 카드 `evidence`에 그림 경로를 넣고 `python3 tools/tasks.py --check`·`--index` → 커밋·push → PR(`gh api`) → 머지.
6. 개발자에게 비교 그림을 파일로 보내고 한국어로 보고한다.

## 3. 지금까지 한 일

| 카드 | 내용 | 상태 |
|---|---|---|
| ART-R10 출구 금색 | 금색 고리 + 머무는 동안 차오르는 8단계(`pxF`, `pxP1~7`), 안내·진행 호·미니맵·범례 금색 | **v156으로 게임에 적용·머지됨** |
| ART-R13 공허 산호 | 변형 8종(부채·뿔·무더기) + 밑동 그림자, 충돌 변경 없음 | v156 적용 |
| ART-R14 결정 기둥 | 톤 정리 `gvE0~3`, 장식 기둥은 부러진 변형 | v156 적용. 미반영: 청백 하이라이트 복원, 4개 기둥 모양 서로 다르게(다음 라운드) |
| ART-R15 보스 방 생명감 | 소품 4안 시트 `docs/art/r15/props_sheet.png`, **추천 D안**(B 바위 점 1개 + 이어진 2단계 테두리 웅덩이 + C 해파리 알갱이). 개별 PNG는 `docs/art/r15/props/` | 그림 완료·머지됨, **게임 적용은 총괄 몫** |
| ART-R17 독 늪 채도 | 90/80/65% 비교 `docs/art/r17/`, **추천 80%**. 주의: 웅덩이 안 연두 알갱이(별도 그림)가 가장 튀므로 그것도 −20% 필요 | 그림 완료·머지됨, 적용은 총괄 몫 |
| ART-R16 제목 대표 그림 | DEC-03(만드는 방식)을 개발자가 정해야 시작 | **대기** |

- 새 비평 에이전트 3종(`palette-auditor`, `pixel-craft-reviewer`, `readability-reviewer`)과 도구 `tools/art/`를 만들었다. 시안 전후 그림은 `docs/art/applied/`.
- R08(탈피 창)·R12 등은 총괄이 v157까지 구현했다. 남은 아트 카드 상태는 `python3 tools/tasks.py --index` 로 확인한다(2026-12-02 todo: R09, R15, R16, R17, R18~R22).

## 4. 도구

- `tools/art/shoot.js <scene> <out.png> [mockJs|-] [texJson|-]` — Playwright로 `index.html`을 열어 장면 촬영. 장면: `exit` `coral` `gdk` `sw`(최종 보스 방) `swamp`(독 늪) `mine`(광맥). 환경변수 `OPT`(시안 글자, mock이 `window.__OPT`로 읽음) `SWN`(`sw` 대기 프레임) `PHASER_JS`.
- 시안 주입 mock: `docs/art/r15/mock_boss.js`(OPT=A/B/C/N), `docs/art/r17/mock_sat.js`(OPT=채도 배수). 게임 파일은 고치지 않는다.
- `tools/art/measure.py` — `bright`(가장 밝은 곳)·`redness`(R−G)·`cvd`(색각 이상 모의)·`contrast`·`sprite` 수치 측정.
- 그림 생성: `tools/art/gen_art_assets.py`(R10·R13·R14, 출력 `assets/art/`), `tools/art/gen_r15_props.py`(R15 소품, 출력 `docs/art/r15/`). 공용 함수는 `tools/art/art_lib.py`.
- **환경 주의:** 작업 공간에서 cdnjs가 막혀 있다. 촬영 때 `PHASER_JS=/home/claude/work/phaser/node_modules/phaser/dist/phaser.min.js` 를 지정한다(없으면 `npm i phaser@3.80.1` 후 `dist/phaser.min.js`). 새 세션이면 이 경로가 없을 수 있다. 한글 글꼴은 `/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc`. PR은 GitHub MCP/`gh pr create`가 403이라 `gh api repos/tjdwns6958-a11y/void-parasite/pulls -f title=… -f head=… -f base=main -f body=…`, 머지는 `gh api -X PUT …/pulls/<번호>/merge -f merge_method=merge`.

## 5. 비평 에이전트 (`.claude/agents/`)

| 에이전트 | 보는 것 |
|---|---|
| `eco-reviewer` | 살아 있는 공허 생태계로 느껴지는가, 몰입을 깨는 점 |
| `palette-auditor` | 팔레트·밝기·붉은색 사용(빨강은 피해·피에만), 수치 검증 |
| `pixel-craft-reviewer` | 해상도·명암 단계·외곽선·외톨이 점·밴딩 |
| `readability-reviewer` | 폰 크기에서 막힘/부술 것/위험/출구 구분, 색각 이상, 윤곽·충돌 범위 |
| `sprite-artist` | SDF/PIL로 그림 여러 안을 만들어 비교 시트 |
| (화면·UX) Design 플러그인 | 켜져 있으면 사용, 아니면 검토 에이전트가 대신(보고에 적는다) |

이 세션에서는 저장소의 새 에이전트가 목록에 늦게 나타났다. 목록에 없으면 `general-purpose` 에이전트에게 해당 `.md`를 읽고 따르라고 시켜 대신한다. 비평은 한국어 400~500자, 문제 3개 이내로 받는다.

## 6. 아트 기준(요약) — 자세한 것은 `docs/art/AUDIT_v152.md` 5절

- 판정 구역은 네모 상자로 표시하지 않고 생물·지형 모양으로 경계를 보인다.
- 공허 틈은 이어진 닫힌 그물 금지, 빛나는 비율 25~35%, 가는 심 + 옅은 번짐, 웅덩이는 한 화면 2~4곳.
- 빨강은 들어오는 피해·피에만. 출구·안내는 금색 계열.
- 보라 계열 일관성, 외곽선 `#0a0812`, 하이라이트는 왼쪽 위, 알갱이·점은 절제한다.
- 텔레그래프(보스 공격 예고)보다 밝거나 시선을 끄는 소품을 두지 않는다. 화면 오른쪽 아래는 조작 버튼에 가려진다.
- 한 그림을 반복해 깔지 않는다(크기·뒤집기·변형).

## 7. 다음에 할 일 후보

1. 개발자에게 다음 그림을 물어본다. 지정이 없으면 R09(엔딩 선택 화면 연출), 그다음 R18~R22 중 그림이 필요한 것.
2. R14 미반영분(기둥 청백 하이라이트·4개 변형) 재시안.
3. R16은 DEC-03 결정 후.
4. 총괄이 R15·R17 그림을 게임에 넣으면 적용 화면을 촬영해 전후를 다시 비평한다.
