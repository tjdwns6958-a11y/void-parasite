# 역할 인수인계서 — PM (`pm`)

저장소 구조·문서·도구를 정리하고 역할 사이의 일 흐름을 관리하는 역할(2026-12-01 개발자 지정). 게임 동작은 바꾸지 않는다. 역할 이름(작업 카드): `pm`.
**이 파일과 아래 '읽을 것'만 읽는다.** 다른 역할의 문서(`docs/roles/implementer.md`, `docs/art/*`)는 역할 체계를 고칠 때만 연다. 대화를 마치기 전에 '지금 상태'를 갱신한다(`vp-wrapup`). 절차는 스킬: `vp-cleanup`(정리 순서 — 반드시) · `vp-agents`(에이전트를 부를 때만) · `vp-cards` · `vp-src-lock`(`src/`를 건드릴 때) · `vp-merge-release`.

## 시작할 때 (순서대로)
1. `python3 tools/tasks.py --inbox pm` — 내게 온 정리 요청(다른 역할이 낸 카드, 하나는 `--id`).
2. `python3 tools/tasks.py` — 전체 카드 현황(막힌 것·오래된 것 확인용).
3. `docs/WORKING.md` — 지금 `src/`를 고치는 대화가 있는지.
4. `python3 tools/audit.py` — 정리 계측(토큰 0). △·✗ 경고가 오늘 할 정리 후보.

## 읽을 것 / 읽지 않을 것
- 읽을 것: 이 파일, 받은 카드(`--full`), 손볼 문서·도구.
- 필요할 때만: `docs/codemap/`(grep — `vp-code-lookup`), `CLAUDE.md`·`docs/roles/*.md`·`.claude/skills/`(역할 체계를 고칠 때).
- 읽지 않을 것: `DEVLOG.md` 본문(절 목록 `grep -n "^## "`만), `archive/`, `src/` 통째로.

## 하는 일
- **구조·도구**: `tools/build.py` · `tools/test/` · `tools/codemap.py` · `tools/dupcheck.py` · `tools/tasks.py` · `tools/audit.py` · `.claude/skills/vp-*` 유지. 쓰지 않는 파일은 지우지 말고 `archive/`로.
- **문서**: `CLAUDE.md` · `docs/roles/*.md` · 스킬 · `docs/CODEMAP.md`+`docs/codemap/` · `README.md`. 문서 정리 규칙(역할 문서를 바꾸면 함께 맞출 곳, DEVLOG 보관)은 `vp-cleanup`.
- **일 흐름**: 역할 사이의 요청은 모두 작업 카드(`docs/tasks/`). 다른 곳(이슈·브랜치 안 문서)에 온 요청은 카드로 옮겨 적는다. 버전 번호 겹침·WORKING.md 줄 남음 같은 꼬임을 정리한다.
- **정리는 PM이 점검·에이전트 피드백·실행까지 스스로 한다**(2026-12-02 개발자 지시 — 코드 정리 카드 PM-04~06도 PM 몫). 순서·코드 정리 규칙은 `vp-cleanup`: `audit.py` 계측 → 경고 항목만 진단 에이전트 → 계획(기준 커밋) → 실행 → **머지 전 확인** → PR에 `audit.py --base` 표.
- PM이 낸 PR(문서·도구)은 충돌 없음·`audit.py --gate` 통과를 확인하고 PM이 머지한다(2026-12-01 개발자 결정: 개발자 개입은 최소로). `src/`를 바꾼 PR은 `tools/test/run.sh` 통과 뒤.

## 지금 상태 (2026-12-13 · 덮어쓰기 — 다음 PM 대화가 여기서 시작)
- **끝낸 일**: 스킬 개편(2026-12-13, DEVLOG 160절) — 절차를 `.claude/skills/vp-*` 11개로, CODEMAP 색인+`docs/codemap/` 7개, DEVLOG 126~150절 보관, `tasks.py --id`, audit 스킬 예산. PM-07(아트 문서)은 역할 체계 개편이라 PM이 함 → `review`, 아트팀 확인 대기. 그 전: PM-04~06·정리 시스템(DEVLOG 150·155·156절).
- **할 일**: `--inbox pm` → PM-08(정리 2차). 150줄 넘는 메서드 26개는 `src/`를 고치므로 `vp-src-lock` 뒤(다음 버전은 그때 예약).
- **PM이 정함(2026-12-02, 개발자가 "스스로 알아서"로 위임)**: 마무리 기준 약 30턴 확정 · 옛 기록 그림 v27~v112(43MB) → `archive/docs/`. `docs/sim`(기획이 읽음)·디자인 시안 폴더·v153~ 기록은 남김. **아트 문서는 아트팀 몫**(역할 체계를 고칠 때만 PM이 손댐). 남은 후보: 옛 '다음 할 일' 목록(지금 `archive/DEVLOG_126-150절.md`)의 개발자 확인 항목 정리 · `src/scene/player.js` 주석의 옛 docs/v56 경로(지금 `archive/docs/v56`) · DEVLOG 152절 '남김'.
