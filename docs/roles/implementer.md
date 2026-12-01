# 역할 인수인계서 — 총괄·구현 (`implementer`)

게임 코드(`src/`)를 고치고, 시험·검토·머지·배포하는 역할. 역할 이름(작업 카드): `implementer`.
**이 파일과 아래 '읽을 것'만 읽는다.** 아트팀 문서(`docs/art/RULES_ART.md`·`HANDOFF_ART.md`)·`docs/roles/pm.md`는 읽지 않는다.
대화를 마치기 전에 1절 '지금 상태'를 갱신해 같은 PR에 넣는다.

## 0. 시작할 때 (순서대로)
1. 최신 `main`에서 브랜치. `docs/WORKING.md` — 다른 대화가 `src/`를 고치는 중이면 시작하지 말고 개발자에게 묻는다. 비어 있으면 자기 줄(주제·브랜치·**예약 버전**·건드릴 파일)을 적어 바로 커밋·push.
2. `python3 tools/tasks.py --inbox developer` — 결정 대기. 내 일을 막는 게 있으면 개발자에게 먼저 묻는다.
3. `python3 tools/tasks.py --inbox implementer` — 내 할 일(맡은 카드 + 내 검토 대기). 카드 하나는 `--owner implementer --full`로 골라 읽는다.
4. 아래 1절 '지금 상태'.

**읽을 것**: 이 파일, 맡은 카드, 고칠 메서드가 있는 `src/` 파일. 메서드 위치는 `grep -n "이름" docs/CODEMAP.md`로 필요한 줄만(통째로 읽지 않기). 아트 카드의 그림은 카드 `evidence` 경로만.
**읽지 않을 것**: `DEVLOG.md` 전체(필요하면 `grep -n "^## " DEVLOG.md` 후 그 절만), `archive/`, 다른 역할의 인수인계서.

## 1. 지금 상태

| 항목 | 상태 |
|---|---|
| 게임 | 「공허 기생충」 — Phaser 3.80.1 로그라이크. 결과물은 `index.html` 한 파일. 비상업 연습 프로젝트 |
| 공개된 게임 | **v151** — https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, public) |
| 코드 | **v159 (`main`, 아직 공개 안 함)**. v154 = 출시 UI P0 카드 ART-R01~R06(PR #29), v155 = ART-R07 게임 오버 · R11 확인 창(PR #30), v156 = [아트팀] R10 출구 금색·R13·R14(PR #31), v157 = R08 탈피 창 사다리·몸 미리보기 · R12 입력 방식별 안내(PR #35), v158 = R09 엔딩 선택 연출(PR #38), v159 = R15 최종 보스 방 소품·해파리 알갱이. 기록 DEVLOG 141~145·147절, 그림 `docs/v154/`~`docs/v159/` |
| 다음 할 일 | ① P1 카드는 R16(DEC-03 대기)만 남음 → P2 카드 R17(독 늪·광맥 채도, 아트팀 추천 80%)부터. 미룸: 해파리 알갱이가 보스 예고선에 미리 반응(R15 eco 지적). R10·R13·R14는 status review(아트팀 v156 적용분 — 검토 받아 done으로). R16은 DEC-03 결정 뒤. 미룸: 공허 계통 '마디 사이 빛 틈' 그림(R08 eco 지적) ② P2 카드 R17~R22 ③ 미룬 것: 가로 안전 영역(가장자리 HUD만 안쪽으로 — CSS 여백은 화면을 0.94배로 줄여 되돌렸음) · 몬스터 Lv 표시가 HUD '포식 0/20'과 겹침 ④ (예전 목록) 그림 시안 채택분 `dev/proposals/` · 옛 보스 조각 `src/scene/bosses/legacy.js` 정리 |
| 결정 대기(개발자) | DEC-01 공개 게임을 다시 배포할지(카드 제목은 v152지만 지금 `main`은 v159) · DEC-02 eco-reviewer 기준표 2개 추가(v155 게임 오버는 ①'픽셀 해상도' 원칙을 미리 따랐음) + v158·v159 검토에서 나온 제안 2개(DEVLOG 145·147절) · DEC-03 대표 그림 방식 |
| 역할별 할 일 | `python3 tools/tasks.py --inbox implementer` · 결정 대기 `--inbox developer` |
| 동시 작업 | `docs/WORKING.md` (구현은 한 번에 한 대화) |

## 2. 구조 (자세한 건 `docs/CODEMAP.md`)

```
src/index.template.html   HTML·CSS 틀
src/boot.js               첫 <script>: 오류 보고·감시견·전체 화면·렌더 배율
src/order.txt             이어 붙이는 순서 ('!class' ~ '!end' = class G 몸체)
src/core/ eco/ gfx/ level/  설정 C · 먹이 관계 ECO/ECOW · 텍스처 · 구역 생성 gen
src/scene/                장면 G의 메서드(영역별). monsters/ = 일반 몬스터 AI, bosses/ = 중간·최종 보스
src/sys/                  VPS(소리) · VPPAD(패드) · VPDEX(도감)
src/hooks/                G.prototype 감싸기(소리·끝 화면·패드·도감…) — 순서 중요
assets/<묶음>/<키>.png     그림. 코드에서는 'asset:<묶음>/<키>.png'
tools/                    build.py · dupcheck.py · codemap.py · tasks.py · test/ · v116_sdf/(그림 시안 렌더러)
archive/                  옛 패치(dev/vNNN)·일회성 스크립트·DEVLOG v1~v140·옛 HANDOFF
```

- 몬스터 AI는 `this[m.k + 'AI']` 이름 규칙(낫그늘만 `khaAI2`). 상태값 목록은 CODEMAP 표.
- **메서드 하나 = 한 곳.** 같은 이름이 두 곳에 있으면 빌드가 멈춘다(예전엔 뒤 정의가 앞을 조용히 덮었음).
- 지금 나오는 보스: 중간 보스 `hcr`(포식)·`gdk`(갑각)·`obs`(공허), 최종 `sw`. 옛 보스(em·rw·atl·kzb·rkb·qnb·wdb)는 만들어지지 않는다.

## 3. 작업 방법

1. `src/`를 고친다(문자열 패치 `dev/vNNN/vNNN_patch.py` 방식은 끝냄). 새 메서드는 위에 `// 한 줄 설명`.
2. `python3 tools/build.py` → `index.html`. 버전을 올릴 때는 `python3 tools/build.py --ver v154`(`<title>`과 `window.VP_VER`를 같이 고침).
3. 시험: `tools/test/run.sh` → 방 훑기 + 흐름 p/c/v 통과/실패. 생태까지 보려면 `ECO=1 tools/test/run.sh`. 흐름은 기록 카드 단추 타이밍으로 가끔 한 번 실패 → 다시 돌려 판단.
   - 봇 전체 플레이: `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` · 장면 녹화 예시: `tools/test/scenes/`
   - 기록·스크린샷은 `$OUT`(기본 `/tmp/vp-test`). 시험 페이지 init: `window.__vpZ=1; __vpNoSave=1; __vpNoTitle=1`.
4. `python3 tools/codemap.py`로 코드 지도 갱신(`--check`는 설명 없는 메서드를 알림).
5. 버전 기록 그림은 `docs/vNNN/`, DEVLOG에 절 하나(`[역할]` 표시).
6. 작업 카드: 구현 뒤 `review_roles`에게 검토(화면 = Design 플러그인, 꺼져 있으면 검토 에이전트 / 생태 = `eco-reviewer`) → 지적 반영 → 카드 `feedback`에 역할별로 적고 `status: done`, 본문에 `구현: vNNN — …` → `python3 tools/tasks.py --check` · `--index`. YAML 값에 `: `가 들어가면 작은따옴표로 감쌀 것.

### v154·v155에서 생긴 공용 도구 (새 UI에 쓸 것)
| 이름 | 파일 | 쓰임 |
|---|---|---|
| `tapPad(o, h=40, w=0)` | `src/scene/ui_title.js` | 버튼 모양은 그대로, 누르는 범위만 최소 40px로. 글자를 바꾼 뒤엔 다시 부를 것 |
| `askBox(dep, 질문, 설명, 예, 아니오, onYes, onNo, yesPri)` | `src/scene/ui_title.js` | 되돌릴 수 없는 동작 전 확인 창. Enter=예 · Esc=아니오 · 뜬 지 0.25초 안의 Enter 무시 · `yesPri=0`이면 '예'가 위험 스타일. 떠 있는 동안 `this.askO`, 닫힌 시각 `this.askT` |
| `wTip(x, y, 글, 색, re, 대상, dy)` · `wTipX` · `flBusy` · `flPlace` | `src/scene/floor.js` | 물체 위 첫 설명 글(한 번에 하나, 화면 안쪽 8px, 오른쪽 아래 터치 버튼 자리 피함, 대상을 따라감) · 떠오르는 글끼리 겹치지 않게 비켜 놓기 |
| `ST()` 최소 12px | `src/core/config.js` | 12px보다 작은 글자는 만들지 않는다. 흐린 글은 `#a39bbd`(4.5:1 이상), 더 흐린 글은 `#958cb2` |
| `this.znT` | `src/scene/core.js` `nextZone` | 구역 소개 띠가 떠 있는 동안: 생태 관찰을 기록하지 않음, 화면 위 관찰 줄 미룸 |
| `inMode()` · `window.__vpIn` | `src/scene/ui_title.js` · `src/boot.js` | 마지막 입력 방식 'kb'·'touch'·'pad'. 조작 안내 글은 `{touch:…, pad:…, kb:…}[this.inMode()]`로. `device.input.touch`로 고르지 말 것 |
| `window.__vpDev` | 일시정지 | 개발용 '⌨ 코드'(보스 바로 플레이) 단추는 이 값이 있을 때만 |

### 시험할 때 주의
- **탈피 확정은 확인 창을 거친다.** 스크립트에서 바로 확정하려면 `s.moltDone(1)`(`bot.js`·`flow.js`·`fullx.js`는 이미 바꿈).
- **Phaser 3.80 트윈은 실제 시계를 따른다.** `GAME.loop.sleep()` + `GAME.step()`으로 프레임을 넘기는 촬영에서는 페이드·안내 글 트윈이 멈춰 보인다 → 트윈이 들어간 장면은 실시간(`waitForTimeout`)으로 찍는다.
- **키 시험은 `page.keyboard.press(키, {delay: 60})` 이상.** 지연 없이 누르면 한 프레임 안에 눌렀다 떼서 `JustDown`을 놓칠 수 있다.
- 촬영 스크립트 예시: 전후 비교 `docs/art/release/capture_ba.js` 방식(같은 시드, 왼쪽 전·오른쪽 후).

## 4. 공개 · 커밋

- **공개는 머지한 뒤 `main`에서만.** `mcp__claude-artifacts__publish_files` — slug 위 값, `base_version`은 `get_artifact`로 확인한 최신 버전 id, `shared_live:"public"`, `artifact_title`은 현재 제목, `title` "공허 기생충 vNNN", files `[{as:"index.html", path:<dist/index.html 절대 경로>}]` — 공개할 파일은 `python3 tools/build.py --min`으로 만든 `dist/index.html`(줄 앞 공백·주석 줄 제거, 약 1.0MB). 시험은 보통 빌드(`index.html`)로 한다.
- 세션이 정해 준 작업 브랜치에 커밋 → PR → **총괄이 직접 머지**(2026-12-01 개발자 결정: 개발자 개입은 최소로). 머지 조건: `tools/test/run.sh` 통과 · 검토 지적 반영 · 충돌 없음. 머지한 뒤 `docs/WORKING.md` 줄을 지운다. PR은 작게.
- 개발자에게 묻는 것은 `DEC-*` 카드와 공개 배포 여부뿐이다.
- 커밋 메시지 끝 줄은 그 세션의 안내를 따른다.

## 5. 개발자 규칙

- 대화는 한국어로. 작업 중간중간 진행 상황을 알린다.
- 바꾸거나 새로 만들 것은 **먼저 예시 3안(이미지)을 보여 주고 고른 것만 적용**한다.
- 연결된 GitHub·Hugging Face는 적극적으로 쓴다. 그 밖의 도구는 먼저 물어본다.
- 참고 자료(테라리아, 리그 오브 레전드 '공허')는 분위기만 — 디자인·스킬을 그대로 따라 하지 않는다.
- 일반 몬스터 디자인(2026-11-23): 보스는 그대로. 모양(실제 동물 바탕)을 먼저 고르고 색을 공허 분위기에 맞춤. 너무 사실적·징그럽지 않게, 눈은 과하게 키우지 않음, 시안은 실제 게임 바닥 위 + 게임 크기로.
- 생태·몬스터·배경·연출을 바꾸면 `eco-reviewer` 검토, 회귀 시험은 `qa-runner`, 그림 시안은 `sprite-artist`(`.claude/agents/`).

## 6. 다른 역할에 일을 넘길 때
작업 카드를 만든다(`docs/tasks/README.md` 형식, `from_role: implementer`, id 접두어 `IMP-`). 그림이 필요하면 `owner_role: art-director`, 구조·문서 정리가 필요하면 `owner_role: pm`.
