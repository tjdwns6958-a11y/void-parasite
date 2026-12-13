---
name: vp-build-test
description: 공허 기생충 src/를 고친 뒤 — 빌드, run.sh 시험, 코드 지도 갱신, 시험 스크립트 주의
---

# 빌드 · 시험

## 고치는 규칙
- 소스는 `src/`. `index.html`은 `python3 tools/build.py` 결과물 — **손으로 고치지 않는다.** (문자열 패치 `dev/vNNN/vNNN_patch.py` 방식은 끝냄.)
- 새 메서드는 위에 `// 한 줄 설명`. **메서드 하나 = 한 곳**(같은 이름이 두 곳이면 빌드가 멈춘다 — `python3 tools/dupcheck.py`).
- 새 UI는 공용 도구를 쓴다(`vp-code-lookup`의 `references/common-ui.md`).

## 순서
1. `python3 tools/build.py` → `index.html`. 버전을 올릴 때는 `python3 tools/build.py --ver vNNN`(`<title>`과 `window.VP_VER`를 같이 고침, 번호는 `vp-src-lock`으로 예약한 것).
2. 시험: `tools/test/run.sh` → 방 훑기 + 흐름 p/c/v 통과/실패. 생태까지 보려면 `ECO=1 tools/test/run.sh`(생태 약 10분 더). 흐름은 기록 카드 단추 타이밍으로 가끔 한 번 실패 → 다시 돌려 판단. **`src/`를 바꾼 PR은 머지 전 반드시 통과.** 오래 걸리면 백그라운드로.
3. `python3 tools/codemap.py`로 코드 지도 갱신(`--check`는 설명 없는 메서드를 알림).
4. 버전 기록 그림은 `docs/vNNN/`, DEVLOG에 절 하나(`[구현]` 표시).

## run.sh 밖의 시험
| 하는 일 | 명령 |
|---|---|
| 봇 전체 플레이 | `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` → `$OUT/rounds/태그/*.json` |
| 생태 시뮬레이션 | `node tools/test/ecosim.js index.html 시드 구역 분` |
| 성능 측정 | `node tools/test/perf.js` · 프레임 상한 `tools/test/fpslimit.js` |
| 장면 녹화 예시 | `tools/test/scenes/*.js` |
| 옮기기·나누기만 한 정리 | `python3 tools/astdiff.py main HEAD` → '같음'이면 동작 그대로(빌드한 `index.html`을 커밋한 뒤 비교. 인자는 커밋이나 파일 경로). 다르면 바뀐 메서드 이름만 |
| 정리 전후 게임 비교 | `tools/test/compare.sh 기준커밋` (`vp-cleanup`) |

기록·스크린샷은 `$OUT`(기본 `/tmp/vp-test`). 시험 페이지 init: `window.__vpZ=1; __vpNoSave=1; __vpNoTitle=1`.

## 시험할 때 주의
- **탈피 확정은 확인 창을 거친다.** 스크립트에서 바로 확정하려면 `s.moltDone(1)`(`bot.js`·`flow.js`·`fullx.js`는 이미 바꿈).
- **Phaser 3.80 트윈은 실제 시계를 따른다.** `GAME.loop.sleep()` + `GAME.step()`으로 프레임을 넘기는 촬영에서는 페이드·안내 글 트윈이 멈춰 보인다 → 트윈이 들어간 장면은 실시간(`waitForTimeout`)으로 찍는다.
- **키 시험은 `page.keyboard.press(키, {delay: 60})` 이상.** 지연 없이 누르면 한 프레임 안에 눌렀다 떼서 `JustDown`을 놓칠 수 있다.
- 촬영 스크립트 예시: 전후 비교 `docs/art/release/capture_ba.js` 방식(같은 시드, 왼쪽 전·오른쪽 후).
- 회귀 시험을 오래 돌릴 때는 `qa-runner` 에이전트(`vp-agents`).
