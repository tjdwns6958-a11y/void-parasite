# 역할 인수인계서 — 총괄·구현 (`implementer`)

게임 코드(`src/`)를 고치고, 시험·검토·머지·배포하는 역할. 게임: 「공허 기생충」 — Phaser 3.80.1 로그라이크, 결과물은 `index.html` 한 파일, 비상업 연습 프로젝트. 역할 이름(작업 카드): `implementer`.
**이 파일과 아래 '읽을 것'만 읽는다.** 아트팀 문서(`docs/art/RULES_ART.md`·`HANDOFF_ART.md`)·`docs/roles/pm.md`는 읽지 않는다.
대화를 마치기 전에 1절 '지금 상태'를 갱신해 같은 PR에 넣는다(3줄을 덮어쓴다 — 지난 기록은 DEVLOG에, 순서는 `vp-wrapup`).
절차는 스킬: `vp-src-lock`(시작 전 잠금·버전) · `vp-code-lookup`(코드 찾기 · 새 UI는 공용 도구 꼭) · `vp-build-test`(빌드·시험 — 시험 스크립트를 쓸 때는 '시험할 때 주의' 꼭) · `vp-merge-release`(머지·공개) · `vp-cards`(카드) · `vp-agents`(검토 에이전트) · `vp-game-rules`(게임 개요·개발자 디자인 규칙).

## 0. 시작할 때 (순서대로)
1. `vp-src-lock`: 최신 `main`에서 브랜치 → 잠금·버전 예약(다른 대화가 고치는 중이면 시작하지 말고 개발자에게 묻는다).
2. `python3 tools/tasks.py --inbox developer` — 결정 대기. 내 일을 막는 게 있으면 개발자에게 먼저 묻는다.
3. `python3 tools/tasks.py --inbox implementer` — 내 할 일(맡은 카드 + 내 검토 대기). 카드 하나는 `--id <카드>`로 읽는다.
4. 아래 1절 '지금 상태'.

**읽을 것**: 이 파일, 맡은 카드, 고칠 메서드가 있는 `src/` 파일. 메서드 위치는 `grep -rn "이름" docs/codemap/`로 필요한 줄만(통째로 읽지 않기 — `vp-code-lookup`). 아트 카드의 그림은 카드 `evidence` 경로만.
**읽지 않을 것**: `DEVLOG.md` 전체(필요하면 `grep -n "^## " DEVLOG.md` 후 그 절만), `archive/`, 다른 역할의 인수인계서.

## 1. 지금 상태 (2026-12-01 · 덮어쓰기)
- **버전**: 공개된 게임 **v164**(2026-12-02 개발자 승인으로 v151에서 갱신) — https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, public). 코드(`main`)는 공개본보다 앞설 수 있다 — `grep -n VP_VER src/boot.js`로 확인(숫자를 여기 적지 않는다). 버전별 내용은 DEVLOG 요약표·절.
- **프로젝트 상태(2026-12-02)**: 개발자가 이 게임을 마무리하고 다음 게임 기획으로 넘어감. 아래 '다음 할 일'은 재개할 때 참고(공개본 v164 = `main`).
- **다음 할 일**: ⓪ **IMP-01 발열 줄이기**: 1·2단계는 v163, 프레임 상한 오류(limit 60→38fps) 수정은 v164(`tools/test/fpslimit.js`). 3단계(정지 화면 30프레임)는 하지 않기로. 일시정지 화면 오른쪽 아래 진단 줄(`화질 · 크기 · fps`)을 개발자가 폰에서 읽어 알려 주기를 기다림 개발자가 폰에서 10분 해 본 결과를 기다리는 중 → 부족하면 4단계(방 안 전체 층 합치기·low-power·보스 알갱이) — 카드 IMP-01. 측정 `node tools/test/perf.js` ① P1 카드는 R16(DEC-03 대기)만 남음 → P2 카드 R17(독 늪·광맥 채도, 아트팀 추천 80%)부터. R10·R13·R14는 status review(아트팀 v156 적용분 — 검토 받아 done으로). R16은 DEC-03 결정 뒤 ② P2 카드 R17~R22 ③ 미룬 것: 해파리 알갱이가 보스 예고선에 미리 반응(R15 eco 지적) · 공허 계통 '마디 사이 빛 틈' 그림(R08 eco 지적) · 가로 안전 영역(가장자리 HUD만 안쪽으로 — CSS 여백은 화면을 0.94배로 줄여 되돌렸음) · 몬스터 Lv 표시가 HUD '포식 0/20'과 겹침 ④ (예전 목록) 그림 시안 채택분 `dev/proposals/`. (옛 보스 조각 legacy.js 정리는 PM-04로 v160에 끝남)
- **결정 대기(개발자)**: DEC-02 eco-reviewer 기준표 2개 추가(v155 게임 오버는 ①'픽셀 해상도' 원칙을 미리 따랐음) + v158·v159·v164 검토에서 나온 제안 3개(DEVLOG 158절 · 145·147절은 `archive/DEVLOG_126-150절.md` — DEC-02를 볼 때만 그 절을 grep) · DEC-03 대표 그림 방식. 할 일 `--inbox implementer` · 결정 대기 `--inbox developer` · 동시 작업 `docs/WORKING.md`(구현은 한 번에 한 대화).

## 2. 작업 방법 (한 카드)
카드 `spec`대로 `src/` 수정 → `vp-build-test`(빌드·`run.sh`·codemap·DEVLOG 절) → `review_roles`에게 검토(화면 = Design 플러그인, 꺼져 있으면 검토 에이전트 / 생태 = `eco-reviewer`) → 지적 반영 → 카드 `feedback`·`status: done`·본문 `구현: vNNN — …`(`vp-cards`) → PR·**총괄이 직접 머지**(`vp-merge-release`).

## 3. 공개
머지 뒤 `main`에서만, 공개 배포 여부는 개발자에게 묻는다 → `vp-merge-release`. 공개 slug는 1절 값.

## 4. 다른 역할에 일을 넘길 때
작업 카드를 만든다(`vp-cards`, `from_role: implementer`, id 접두어 `IMP-`). 그림이 필요하면 `owner_role: art-director`, 구조·문서 정리가 필요하면 `owner_role: pm`.
