# 도구 목록 — 정해진 것을 먼저 쓴다

`tools/`에는 200개가 넘는 스크립트가 있지만 대부분 한 번 쓰고 끝난 것이다. **새로 만들기 전에 아래 표에서 고른다.** 새로 만들면 출력은 요약 몇 줄로 하고 이 표에 한 줄 추가한다.

## 코드 읽기 (토큰 절약)
| 도구 | 쓰는 법 | 용도 |
|---|---|---|
| `fn.py` | `python3 tools/fn.py 이름` · `--all` · `--grep "문자열"` | 메서드 하나(실제로 실행되는 마지막 정의)만 보기, 문자열 위치 |
| `codemap.py` | `python3 tools/codemap.py` | `docs/CODEMAP.md` 다시 만들기(`index.html`을 바꾼 뒤) |
| `dupcheck.py` | `python3 tools/dupcheck.py` | 머지 전: 같은 메서드를 `main`과 이 브랜치가 각각 덮어썼는지 |
| `tasks.py` | `python3 tools/tasks.py --owner implementer --status todo` · `--check` · `--index` | 역할별 작업 카드 |

## 시험본 만들기
1. `curl -sSL -o phaser.min.js https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js` (작업 폴더에)
2. `sed 's#https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js#phaser.min.js#' index.html > game.html`
3. 플래그: `window.__vpZ=1;window.__vpNoSave=1;window.__vpNoTitle=1` (`addInitScript`)

## 시험·촬영
| 도구 | 쓰는 법 | 용도 |
|---|---|---|
| `flow.js` | `K=c GF=game.html node tools/flow.js` | 처음부터 엔딩까지 진행 단계가 막힘없이 이어지는지(계통 p/c/v) |
| `fullx.js` + `sumx.py` | `ASSIST=1 node tools/fullx.js <태그> <p\|c\|v> <판수> <시드> 0` → `python3 tools/sumx.py <로그>` | 전체 플레이 봇(멈춤·오류·메모리) |
| `mbBotS.js` | `GF=game.html SEED=70 node tools/mbBotS.js 6 9 c human` | 중간 보스 난이도 |
| `swBot.js` | `SEED=40 node tools/swBot.js game.html 5 12 p3c1v1 human 420 0` | 최종 보스 난이도 |
| `tour129.js` | `node tools/tour129.js game.html <출력폴더>` | 1·2구역 방 종류별·보스 촬영 |
| `audit144.js` | (경로를 고쳐서) | 제목·일시정지·탈피·게임 오버 촬영 |
| `../docs/art/release/capture_ba.js` | `node docs/art/release/capture_ba.js game.html <출력> before\|after` | 같은 장면 전후 비교(난수 고정, 시안 주입) |
| `fanggap.js` | — | 송곳니 교차 0 확인(턱 모양을 바꿀 때 필수) |

## 주의
- CPU가 2개라 Chromium은 동시에 2개까지.
- 응답이 끝나면 백그라운드 프로세스가 죽을 수 있다. 꼭 끝나야 하는 시험은 포그라운드로(최대 600초).
- 결과 확인은 숫자(오류 수, 판정 값, 객체 목록) 먼저, 그림은 필요한 부분만 잘라서.
