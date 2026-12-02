# 역할 인수인계서 — 총괄·구현 (`implementer`)

게임 코드(`src/`)를 고치고, 시험·검토·머지·배포하는 역할. 게임: 「공허 기생충」 — Phaser 3.80.1 로그라이크, 결과물은 `index.html` 한 파일, 비상업 연습 프로젝트. 역할 이름(작업 카드): `implementer`.
**이 파일과 아래 '읽을 것'만 읽는다.** 아트팀 문서(`docs/art/RULES_ART.md`·`HANDOFF_ART.md`)·`docs/roles/pm.md`는 읽지 않는다.
대화를 마치기 전에 1절 '지금 상태'를 갱신해 같은 PR에 넣는다(3줄을 덮어쓴다 — 지난 기록은 DEVLOG에).
공용 도구표·시험 주의·배포 상세·구조도·개발자 규칙·버전 기록은 **`docs/roles/implementer_ref.md`** — 필요할 때 `grep -n "^## \|^### " docs/roles/implementer_ref.md`로 절을 찾아 그 절만 읽는다(새 UI를 만들 때는 '공용 도구', 시험 스크립트를 쓸 때는 '시험할 때 주의'는 꼭).

## 0. 시작할 때 (순서대로)
1. 최신 `main`에서 브랜치. `docs/WORKING.md` — 다른 대화가 `src/`를 고치는 중이면 시작하지 말고 개발자에게 묻는다. 비어 있으면 자기 줄을 적어 바로 커밋·push(`CLAUDE.md` 공통 규칙).
2. `python3 tools/tasks.py --inbox developer` — 결정 대기. 내 일을 막는 게 있으면 개발자에게 먼저 묻는다.
3. `python3 tools/tasks.py --inbox implementer` — 내 할 일(맡은 카드 + 내 검토 대기). 카드 하나는 `--owner implementer --full`로 골라 읽는다.
4. 아래 1절 '지금 상태'.

**읽을 것**: 이 파일, 맡은 카드, 고칠 메서드가 있는 `src/` 파일. 메서드 위치는 `grep -n "이름" docs/CODEMAP.md`로 필요한 줄만(통째로 읽지 않기). 아트 카드의 그림은 카드 `evidence` 경로만.
**읽지 않을 것**: `DEVLOG.md` 전체(필요하면 `grep -n "^## " DEVLOG.md` 후 그 절만), `archive/`, 다른 역할의 인수인계서.

## 1. 지금 상태 (2026-12-01 · 덮어쓰기)
- **버전**: 공개된 게임 **v164**(2026-12-02 개발자 승인으로 v151에서 갱신) — https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, public). 코드(`main`)는 공개본보다 앞설 수 있다 — `grep -n VP_VER src/boot.js`로 확인(숫자를 여기 적지 않는다). 버전별 내용은 ref '버전 기록'.
- **프로젝트 상태(2026-12-02)**: 개발자가 공허 기생충 작업을 여기서 마무리하고 다음 게임 기획으로 넘어감. 아래 '다음 할 일'은 재개할 때의 참고(공개본 v164, 코드 `main`과 같음).
- **다음 할 일**: ⓪ **IMP-01 발열 줄이기**: 1·2단계는 v163, 프레임 상한 오류(limit 60→38fps) 수정은 v164(`tools/test/fpslimit.js`). 3단계(정지 화면 30프레임)는 하지 않기로. 일시정지 화면 오른쪽 아래 진단 줄(`화질 · 크기 · fps`)을 개발자가 폰에서 읽어 알려 주기를 기다림 개발자가 폰에서 10분 해 본 결과를 기다리는 중 → 부족하면 4단계(방 안 전체 층 합치기·low-power·보스 알갱이) — 카드 IMP-01. 측정 `node tools/test/perf.js` ① P1 카드는 R16(DEC-03 대기)만 남음 → P2 카드 R17(독 늪·광맥 채도, 아트팀 추천 80%)부터. R10·R13·R14는 status review(아트팀 v156 적용분 — 검토 받아 done으로). R16은 DEC-03 결정 뒤 ② P2 카드 R17~R22 ③ 미룬 것: 해파리 알갱이가 보스 예고선에 미리 반응(R15 eco 지적) · 공허 계통 '마디 사이 빛 틈' 그림(R08 eco 지적) · 가로 안전 영역(가장자리 HUD만 안쪽으로 — CSS 여백은 화면을 0.94배로 줄여 되돌렸음) · 몬스터 Lv 표시가 HUD '포식 0/20'과 겹침 ④ (예전 목록) 그림 시안 채택분 `dev/proposals/`. (옛 보스 조각 legacy.js 정리는 PM-04로 v160에 끝남)
- **결정 대기(개발자)**: DEC-02 eco-reviewer 기준표 2개 추가(v155 게임 오버는 ①'픽셀 해상도' 원칙을 미리 따랐음) + v158·v159·v164 검토에서 나온 제안 3개(DEVLOG 145·147·158절) · DEC-03 대표 그림 방식. 할 일 `--inbox implementer` · 결정 대기 `--inbox developer` · 동시 작업 `docs/WORKING.md`(구현은 한 번에 한 대화).

## 2. 작업 방법
1. `src/`를 고친다(문자열 패치 `dev/vNNN/vNNN_patch.py` 방식은 끝냄). 새 메서드는 위에 `// 한 줄 설명`. **메서드 하나 = 한 곳**(같은 이름이 두 곳이면 빌드가 멈춘다).
2. `python3 tools/build.py` → `index.html`. 버전을 올릴 때는 `python3 tools/build.py --ver vNNN`(`<title>`과 `window.VP_VER`를 같이 고침, 번호는 `WORKING.md`에 예약한 것).
3. 시험: `tools/test/run.sh` → 방 훑기 + 흐름 p/c/v 통과/실패. 생태까지 보려면 `ECO=1 tools/test/run.sh`(생태 약 10분 더). 흐름은 기록 카드 단추 타이밍으로 가끔 한 번 실패 → 다시 돌려 판단. 그 밖의 시험(봇·녹화)과 주의점은 ref.
4. `python3 tools/codemap.py`로 코드 지도 갱신(`--check`는 설명 없는 메서드를 알림).
5. 버전 기록 그림은 `docs/vNNN/`, DEVLOG에 절 하나(`[구현]` 표시).
6. 작업 카드: 구현 뒤 `review_roles`에게 검토(화면 = Design 플러그인, 꺼져 있으면 검토 에이전트 / 생태 = `eco-reviewer`) → 지적 반영 → 카드 `feedback`에 역할별로 적고 `status: done`, 본문에 `구현: vNNN — …` → `python3 tools/tasks.py --check` · `--index`. YAML 값에 `: `가 들어가면 작은따옴표로 감쌀 것.

## 3. 머지 · 공개 (요약 — 공개 절차 상세는 ref '공개')
- 세션이 정해 준 작업 브랜치에 커밋 → PR → **총괄이 직접 머지**(2026-12-01 개발자 결정: 개발자 개입은 최소로). 머지 조건: `tools/test/run.sh` 통과 · 검토 지적 반영 · 충돌 없음. 머지한 뒤 `docs/WORKING.md` 줄을 지운다. PR은 작게.
- **공개는 머지한 뒤 `main`에서만**(공개 배포 여부는 개발자에게 묻는다). 공개 파일은 `python3 tools/build.py --min` → `dist/index.html`.
- 개발자에게 묻는 것은 `DEC-*` 카드와 공개 배포 여부뿐이다. 커밋 메시지 끝 줄은 그 세션의 안내를 따른다.

## 4. 다른 역할에 일을 넘길 때
작업 카드를 만든다(`docs/tasks/README.md` 형식, `from_role: implementer`, id 접두어 `IMP-`). 그림이 필요하면 `owner_role: art-director`, 구조·문서 정리가 필요하면 `owner_role: pm`.
