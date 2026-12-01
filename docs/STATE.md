# 지금 상태 — 새 대화는 이것부터 (3KB 이내로 유지)

갱신 2026-12-01 · 버전이 바뀌거나 결정이 생기면 이 파일을 고친다. 긴 기록은 필요할 때만 연다.

## 한눈에
- 게임: 「공허 기생충」 — Phaser 3.80.1, `index.html` 한 파일(약 0.96MB: base64 그림 32만 자 + 장면 클래스 `G` 55만 자). 비상업 연습 프로젝트.
- `main` = **v152**. 공개본 = **v151** https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, 최신 버전 id `1796051091-f66f`, public). v152 배포 여부는 카드 `DEC-01`.
- 할 일: `python3 tools/tasks.py --owner developer`(결정 대기) · `--owner implementer --status todo`(구현). 규칙 `docs/tasks/README.md`.
- **추천 구현 순서: `EFF-01`(그림 데이터 분리 — 이후 모든 작업의 토큰이 줄어듦) → `ART-R01~R06`(P0) → 나머지.** EFF-01이 끝나면 패치 대상이 `src/game.html`로 바뀐다.
- 지금 구현 중인 대화: `docs/WORKING.md`.

## 꼭 지킬 것 (개발자 규칙 요약 — 전문은 HANDOFF.md 1절)
- 한국어로 대화. 작업 중간중간 진행 상황을 알린다.
- 바꾸거나 새로 만들 것은 먼저 시안 3안 이상을 그림으로 보여 주고 고른 것만 적용(개발자가 맡긴 경우 예외).
- 송곳니(물기 턱) 그림은 서로 교차 금지(`tools/fanggap.js`).
- 보스는 동적·직관적, 피해야만 이기는 패턴. 일반 몬스터는 실제 동물 바탕·비대칭·생물적인 움직임(기준표 `.claude/agents/eco-reviewer.md`).
- 역할·플러그인·동시 작업 규칙은 `CLAUDE.md`.

## 코드 읽는 법 (토큰 절약)
- `index.html`을 통째로 읽거나 `grep`으로 줄 전체를 출력하지 않는다(한 줄이 최대 8.8만 자).
- 지도: `docs/CODEMAP.md` · 메서드 하나: `python3 tools/fn.py 이름` · 문자열 위치: `python3 tools/fn.py --grep "문자열"`.
- 같은 이름의 메서드는 마지막 정의만 실행된다. `fn.py`는 마지막 것만 보여 준다.

## 패치·시험
- 패치 = `dev/vNNN/vNNN_patch.py`(기준 문자열 `rep()`), 버전 표기 `<title>`·`window.VP_VER`.
- 시험본: Phaser를 로컬 `phaser.min.js`로 바꾼 사본 + 플래그 `window.__vpZ=1;__vpNoSave=1;__vpNoTitle=1`. 전후 비교 촬영 `docs/art/release/capture_ba.js`. 도구 목록 `tools/README.md`.
- 머지 전 `python3 tools/dupcheck.py`, 코드를 바꿨으면 `python3 tools/codemap.py`.

## 긴 기록 (필요할 때만)
- 최근 절: `DEVLOG.md` · 옛 절: `docs/devlog/` · 버전 표: `docs/devlog/versions.md` · 개발자 규칙 전문·작업 방법: `HANDOFF.md`
- 아트 점검·출시 수정 목록: `docs/art/`
