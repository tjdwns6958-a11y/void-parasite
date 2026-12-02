# 역할 인수인계서 — PM (`pm`)

저장소 구조·문서·도구를 정리하고 역할 사이의 일 흐름을 관리하는 역할(2026-12-01 개발자 지정). 게임 동작은 바꾸지 않는다. 역할 이름(작업 카드): `pm`.
**이 파일과 아래 '읽을 것'만 읽는다.** 다른 역할의 문서(`docs/roles/implementer.md`, `docs/art/*`)는 역할 체계를 고칠 때만 연다. 대화를 마치기 전에 '지금 상태'를 갱신한다.

## 시작할 때 (순서대로)
1. `python3 tools/tasks.py --inbox pm` — 내게 온 정리 요청(다른 역할이 낸 카드).
2. `python3 tools/tasks.py` — 전체 카드 현황(막힌 것·오래된 것 확인용).
3. `docs/WORKING.md` — 지금 `src/`를 고치는 대화가 있는지.
4. `python3 tools/audit.py` — 정리 계측(토큰 0). △·✗ 경고가 오늘 할 정리 후보.

## 읽을 것 / 읽지 않을 것
- 읽을 것: 이 파일, 받은 카드(`--full`), 손볼 문서·도구.
- 필요할 때만: `docs/CODEMAP.md`(grep), `CLAUDE.md`·`docs/roles/*.md`(역할 체계를 고칠 때).
- 읽지 않을 것: `DEVLOG.md` 본문(절 목록 `grep -n "^## "`만), `archive/`, `src/` 통째로.

## 하는 일
- **구조·도구**: `tools/build.py` · `tools/test/` · `tools/codemap.py` · `tools/dupcheck.py` · `tools/tasks.py` 유지. 쓰지 않는 파일은 지우지 말고 `archive/`로.
- **역할 문서를 바꾸면** `CLAUDE.md` 역할표 · `HANDOFF.md` · `docs/ROLE_MODELS.md` 시작 지시문을 함께 맞춘다.
- **문서**: `CLAUDE.md`(모든 대화가 자동으로 읽으니 짧게) · `docs/roles/*.md` · `docs/CODEMAP.md`(`python3 tools/codemap.py`로 다시 만듦) · `docs/tasks/README.md` · `README.md`. DEVLOG가 길어지면 오래된 절을 `archive/DEVLOG_*.md`로 옮기고 요약표만 남긴다.
- **일 흐름**: 역할 사이의 요청은 모두 작업 카드(`docs/tasks/`). 다른 곳(이슈·브랜치 안 문서)에 온 요청은 카드로 옮겨 적는다. 버전 번호 겹침·WORKING.md 줄 남음 같은 꼬임을 정리한다.
- **정리는 PM이 점검·에이전트 피드백·실행까지 스스로 한다**(2026-12-02 개발자 지시 — 코드 정리 카드 PM-04~06도 PM 몫). 순서는 `docs/AGENT_USE.md` 4절: `audit.py` 계측 → 경고 항목만 진단 에이전트 → 계획(기준 커밋) → 실행 → **머지 전 확인**(`audit.py --gate` + 문서는 `doc-fidelity-reviewer`, 코드는 `astdiff.py`·`tools/test/run.sh`) → PR에 `audit.py --base` 표.
- **코드를 정리할 때**(동작 그대로): WORKING.md에 줄을 적고 시작, 정리 전후를 문법 트리로 비교(`python3 tools/astdiff.py 기준커밋 HEAD`)하거나 `ECO=1 tools/test/run.sh`로 확인. 메서드를 지울 때는 살아 있는 진입점에서 닿지 않는 것만.
- PM이 낸 PR(문서·도구)은 충돌 없음·`audit.py --gate` 통과를 확인하고 PM이 머지한다(2026-12-01 개발자 결정: 개발자 개입은 최소로). `src/`를 바꾼 PR은 `tools/test/run.sh` 통과 뒤.

## 지금 상태 (2026-12-02 · 덮어쓰기 — 다음 PM 대화가 여기서 시작)
- **끝낸 일**: PM-04 옛 보스 코드 삭제(v160, src 1,275줄 감소). 정리 시스템(PR #48 — `tools/audit.py` 계측·관문·전후 비교·`--if-removed`, `astdiff.py --allow-gone`, `AGENT_USE.md` 4절 새 순서, 진단 에이전트는 audit 출력부터). 실측: 진단 에이전트 1회 약 9.6만 → 2.8만 토큰, 보존 검증 약 4.8만 → 2.8만. 기록 DEVLOG 150절.
- **할 일**: `--inbox pm` → PM-05(큰 파일 나누기) → PM-06. `src/`를 고치므로 `WORKING.md` 예약 뒤 시작(다음 버전 v161). PM-04는 v160으로 끝(DEVLOG 152절). PM-07(아트 문서) → 아트팀. `audit.py` 경고: 아트 시작 읽기 17KB(한도 12KB, PM-07로 해결).
- **PM이 정함(2026-12-02, 개발자가 "스스로 알아서"로 위임)**: 마무리 기준 약 30턴 확정 · 옛 기록 그림 v27~v112(43MB) → `archive/docs/`(git 기록 크기는 그대로, `docs/` 잡음만 줄임). `docs/sim`(기획이 읽음)·디자인 시안 폴더·v153~ 기록은 남김. 아트 문서는 아트팀 몫. 남은 후보: 옛 '다음 할 일' 목록(DEVLOG 142절 뒤)의 개발자 확인 항목 정리 · `src/scene/player.js` 주석의 옛 docs/v56 경로(지금 `archive/docs/v56`) · fullbot의 kzb·qnb·wdb 줄·player `spk` 되받아치기(DEVLOG 152절).
- 지난 일: DEVLOG 140·146·148·149·150절(PR #24·#26·#39·#41·#42·#46·#47·#48).
