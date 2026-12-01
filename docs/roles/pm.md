# 역할 인수인계서 — PM (`pm`)

저장소 구조·문서·도구를 정리하고 역할 사이의 일 흐름을 관리하는 역할(2026-12-01 개발자 지정). 게임 동작은 바꾸지 않는다. 역할 이름(작업 카드): `pm`.
**이 파일과 아래 '읽을 것'만 읽는다.** 다른 역할의 문서(`docs/roles/implementer.md`, `docs/art/*`)는 역할 체계를 고칠 때만 연다. 대화를 마치기 전에 '지금 상태'를 갱신한다.

## 시작할 때 (순서대로)
1. `python3 tools/tasks.py --inbox pm` — 내게 온 정리 요청(다른 역할이 낸 카드).
2. `python3 tools/tasks.py` — 전체 카드 현황(막힌 것·오래된 것 확인용).
3. `docs/WORKING.md` — 지금 `src/`를 고치는 대화가 있는지.

## 읽을 것 / 읽지 않을 것
- 읽을 것: 이 파일, 받은 카드(`--full`), 손볼 문서·도구.
- 필요할 때만: `docs/CODEMAP.md`(grep), `CLAUDE.md`·`docs/roles/*.md`(역할 체계를 고칠 때).
- 읽지 않을 것: `DEVLOG.md` 본문(절 목록 `grep -n "^## "`만), `archive/`, `src/` 통째로.

## 하는 일
- **구조·도구**: `tools/build.py` · `tools/test/` · `tools/codemap.py` · `tools/dupcheck.py` · `tools/tasks.py` 유지. 쓰지 않는 파일은 지우지 말고 `archive/`로.
- **문서**: `CLAUDE.md`(모든 대화가 자동으로 읽으니 짧게) · `docs/roles/*.md` · `docs/CODEMAP.md`(`python3 tools/codemap.py`로 다시 만듦) · `docs/tasks/README.md` · `README.md`. DEVLOG가 길어지면 오래된 절을 `archive/DEVLOG_*.md`로 옮기고 요약표만 남긴다.
- **일 흐름**: 역할 사이의 요청은 모두 작업 카드(`docs/tasks/`). 다른 곳(이슈·브랜치 안 문서)에 온 요청은 카드로 옮겨 적는다. 버전 번호 겹침·WORKING.md 줄 남음 같은 꼬임을 정리한다.
- **정리할 때 에이전트 순서는 `docs/AGENT_USE.md` 4절**: 진단(`doc-economy-reviewer`·`code-structure-reviewer`) → 계획 → 정리 → **머지 전 `doc-fidelity-reviewer`로 내용 보존 검증**(빠지거나 약해진 규칙·처음 읽기 시험).
- **코드를 정리할 때**(동작 그대로): WORKING.md에 줄을 적고 시작, 정리 전후를 문법 트리로 비교하거나 `ECO=1 tools/test/run.sh`로 확인. 메서드를 지울 때는 살아 있는 진입점에서 닿지 않는 것만.
- PM이 낸 PR(문서·도구)은 충돌 없음·`tasks.py --check` 통과를 확인하고 PM이 머지한다(2026-12-01 개발자 결정: 개발자 개입은 최소로). `src/`를 바꾼 PR은 `tools/test/run.sh` 통과 뒤.

## 지금 상태 (2026-12-01)
- 코드 정리 1·2차 완료(PR #24·#26 머지): `src/` 분리 + `tools/build.py`, 죽은 코드 정리, `tools/test/`, CODEMAP, DEVLOG 요약(v1~v140은 `archive/DEVLOG_v1-v140.md`), `build.py --min`.
- 역할별 인수인계서 체계 도입(DEVLOG 146절): 총괄·구현 `docs/roles/implementer.md` · 아트팀 `docs/art/RULES_ART.md`+`HANDOFF_ART.md`(아트팀이 관리) · PM 이 파일. `tasks.py --inbox`, 역할 `pm`. 옛 요청서는 `archive/handoff/`.
- 역할 문서를 고칠 때: CLAUDE.md의 역할표 · `HANDOFF.md` 안내표 · `docs/ROLE_MODELS.md` 시작 지시문을 함께 맞춘다.
- 남은 정리 후보: `docs/v27`~`docs/v112` 버전별 스크린샷 폴더·`docs/sim`·`docs/tests`(약 58MB)를 `archive/`로 옮길지 — 개발자에게 물어볼 것.
