# 총괄·구현 참고 (`implementer_ref`)

> **보관본(2026-12-13 [PM] 스킬 개편).** 내용은 `.claude/skills/vp-game-rules`·`vp-code-lookup`·`vp-build-test`·`vp-merge-release`로 옮겼다. 이 파일은 고치지 않는다.

`docs/roles/implementer.md`(필수)에서 옮겨 온 참고 내용. **통째로 읽지 않는다** — `grep -n "^## \|^### " docs/roles/implementer_ref.md`로 필요한 절만.

## 게임 개요
- 공허(Void) 배경. 플레이어는 유기물·무기물을 먹고 **탈피로 진화**하는 공허 기생충(벌레 모양).
- 2D 픽셀 · 로그라이크 · 생존. **모바일 가로 화면**(왼쪽 조이스틱, 오른쪽 물기/섭취 버튼), PC는 키보드.
- 목표: **한 판 평균 약 10분 · 구역 3개 · 엔딩 2개**(공허에 남기 / 밖으로 나가기).
- 에너지가 시간이 지나면 줄고(초당 0.5), 0이 되면 죽는다. 먹어서 채우고, 탈피하면 가득 찬다.

## 구조 (자세한 건 `docs/CODEMAP.md`)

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

## 시험 (run.sh 밖)
- 봇 전체 플레이: `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` · 장면 녹화 예시: `tools/test/scenes/`
- 옮기기·나누기만 한 정리(카드 PM-05·PM-06 등): `python3 tools/astdiff.py main HEAD` → '같음'이면 동작이 그대로(빌드한 `index.html`을 커밋한 뒤 비교. 인자는 커밋이나 파일 경로). 다르면 바뀐 메서드 이름만 나온다.
- 기록·스크린샷은 `$OUT`(기본 `/tmp/vp-test`). 시험 페이지 init: `window.__vpZ=1; __vpNoSave=1; __vpNoTitle=1`.

### 시험할 때 주의
- **탈피 확정은 확인 창을 거친다.** 스크립트에서 바로 확정하려면 `s.moltDone(1)`(`bot.js`·`flow.js`·`fullx.js`는 이미 바꿈).
- **Phaser 3.80 트윈은 실제 시계를 따른다.** `GAME.loop.sleep()` + `GAME.step()`으로 프레임을 넘기는 촬영에서는 페이드·안내 글 트윈이 멈춰 보인다 → 트윈이 들어간 장면은 실시간(`waitForTimeout`)으로 찍는다.
- **키 시험은 `page.keyboard.press(키, {delay: 60})` 이상.** 지연 없이 누르면 한 프레임 안에 눌렀다 떼서 `JustDown`을 놓칠 수 있다.
- 촬영 스크립트 예시: 전후 비교 `docs/art/release/capture_ba.js` 방식(같은 시드, 왼쪽 전·오른쪽 후).

## 공용 도구 (v154·v155에서 생김 — 새 UI에 쓸 것)
| 이름 | 파일 | 쓰임 |
|---|---|---|
| `tapPad(o, h=40, w=0)` | `src/scene/ui_title.js` | 버튼 모양은 그대로, 누르는 범위만 최소 40px로. 글자를 바꾼 뒤엔 다시 부를 것 |
| `askBox(dep, 질문, 설명, 예, 아니오, onYes, onNo, yesPri)` | `src/scene/ui_title.js` | 되돌릴 수 없는 동작 전 확인 창. Enter=예 · Esc=아니오 · 뜬 지 0.25초 안의 Enter 무시 · `yesPri=0`이면 '예'가 위험 스타일. 떠 있는 동안 `this.askO`, 닫힌 시각 `this.askT` |
| `wTip(x, y, 글, 색, re, 대상, dy)` · `wTipX` · `flBusy` · `flPlace` | `src/scene/floor_bg.js` | 물체 위 첫 설명 글(한 번에 하나, 화면 안쪽 8px, 오른쪽 아래 터치 버튼 자리 피함, 대상을 따라감) · 떠오르는 글끼리 겹치지 않게 비켜 놓기 |
| `ST()` 최소 12px | `src/core/config.js` | 12px보다 작은 글자는 만들지 않는다. 흐린 글은 `#a39bbd`(4.5:1 이상), 더 흐린 글은 `#958cb2` |
| `this.znT` | `src/scene/core_zone.js` `nextZone` | 구역 소개 띠가 떠 있는 동안: 생태 관찰을 기록하지 않음, 화면 위 관찰 줄 미룸 |
| `inMode()` · `window.__vpIn` | `src/scene/ui_title.js` · `src/boot.js` | 마지막 입력 방식 'kb'·'touch'·'pad'. 조작 안내 글은 `{touch:…, pad:…, kb:…}[this.inMode()]`로. `device.input.touch`로 고르지 말 것 |
| `window.__vpDev` | 일시정지 | 개발용 '⌨ 코드'(보스 바로 플레이) 단추는 이 값이 있을 때만 |

## 공개
- **공개는 머지한 뒤 `main`에서만.** `mcp__claude-artifacts__publish_files` — slug는 implementer.md 1절 값, `base_version`은 `get_artifact`로 확인한 최신 버전 id, `shared_live:"public"`, `artifact_title`은 현재 제목, `title` "공허 기생충 vNNN", files `[{as:"index.html", path:<dist/index.html 절대 경로>}]` — 공개할 파일은 `python3 tools/build.py --min`으로 만든 `dist/index.html`(줄 앞 공백·주석 줄 제거, 약 1.0MB). 시험은 보통 빌드(`index.html`)로 한다.

## 개발자 규칙 (구현 쪽)
한국어·진행 상황 알림·예시 3안(이미지) 먼저는 `CLAUDE.md` 공통 규칙.
- 연결된 GitHub·Hugging Face는 적극적으로 쓴다. 그 밖의 도구는 먼저 물어본다.
- 참고 자료(테라리아, 리그 오브 레전드 '공허')는 분위기만 — 디자인·스킬을 그대로 따라 하지 않는다(2026-11-19).
- **원작(리그 오브 레전드)에 얽매이지 않는다.** '공허'라는 배경과 생태계의 큰 틀만 따르고, 몬스터·보스는 자유롭게 만든다(2026-11-18 변경). 비상업적 연습 프로젝트.
- 일반 몬스터 디자인(2026-11-23): 보스는 그대로. 모양(실제 동물 바탕)을 먼저 고르고 색을 공허 분위기에 맞춤. 너무 사실적·징그럽지 않게, 눈은 과하게 키우지 않음, 시안은 실제 게임 바닥 위 + 게임 크기로.
- 생태·몬스터·배경·연출을 바꾸면 `eco-reviewer` 검토, 회귀 시험은 `qa-runner`, 그림 시안은 `sprite-artist`(`.claude/agents/`).

## 버전 기록 (v154~ · 자세한 건 DEVLOG 절)
- 2026-12-01 기준 코드 v159(`main`, 공개 안 함). v154 = 출시 UI P0 카드 ART-R01~R06(PR #29), v155 = ART-R07 게임 오버 · R11 확인 창(PR #30), v156 = [아트팀] R10 출구 금색·R13·R14(PR #31), v157 = R08 탈피 창 사다리·몸 미리보기 · R12 입력 방식별 안내(PR #35), v158 = R09 엔딩 선택 연출(PR #38), v159 = R15 최종 보스 방 소품·해파리 알갱이. 기록 DEVLOG 141~145·147절, 그림 `docs/v154/`~`docs/v159/`.
