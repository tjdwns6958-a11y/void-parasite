# 작업 카드 — 역할 사이의 요청은 모두 여기로

여러 역할(아트 디렉터, 생태 검토, 화면·UX 검토, 개발자)이 낸 수정사항을 **한 문서에 섞어 쓰지 않고**, 항목 하나 = 파일 하나(`docs/tasks/<id>.md`)로 둔다. 파일 맨 위의 YAML에 '누가 냈고, 누가 고치고, 누가 검토하는지'를 필드로 적는다. 사람이 읽는 긴 설명 문서(`docs/art/*.md`)는 근거 자료이고, **할 일의 기준은 이 카드다.**

## 역할 이름 (이 값만 쓴다)
| 역할 | 뜻 |
|---|---|
| `developer` | 개발자(사람). 결정을 내린다 |
| `art-director` | 아트 디렉터 대화. 점검·시안·수정안을 낸다. 구현하지 않는다 |
| `implementer` | 총괄·구현 대화. `src/`를 고치고 빌드·시험·배포한다 |
| `pm` | PM 대화. 구조·문서·도구 정리, 일 흐름 관리. 게임 동작은 바꾸지 않는다 |
| `eco-reviewer` | 생태·몰입 검토 에이전트(`.claude/agents/eco-reviewer.md`) |
| `ux-reviewer` | 화면·UX 검토(Design 플러그인, 없으면 검토 에이전트) |

## 카드 필드
```yaml
id: ART-R10            # 접두어 = 낸 쪽 (ART = 아트 디렉터, IMP = 구현, PM = PM, DEC = 개발자 결정, ECO/UX = 검토자가 직접 낸 항목)
title: 한 줄 제목
from_role: art-director        # 누가 냈나
owner_role: implementer        # 누가 처리하나 (developer면 결정 대기)
review_roles: [eco-reviewer, ux-reviewer]   # 구현 뒤 누가 검토하나
priority: P0 | P1 | P2
status: needs-decision | todo | doing | review | done | dropped
depends_on: [ART-R02]          # 먼저 끝나야 하는 카드
where: [고칠 메서드·줄 번호 힌트]   # 줄 번호는 v152 기준, 이름으로 다시 찾을 것
evidence: [근거 그림 경로]
spec: [무엇을 어떻게 — 수치 포함]
acceptance: [끝났다고 볼 조건]
feedback:                      # 검토자 지적과 처리 결과 — 역할별로 남는다
  - role: eco-reviewer
    note: 지적 내용
    adopted: yes | no | spec | later   # yes = 시안에 반영, spec = 구현 때 할 것으로 spec에 넣음, later = 이번 범위 밖, no = 안 함
    reason: no·later일 때 이유
```
본문(두 번째 `---` 아래)에는 필요한 경우만 짧은 메모.

## 각 역할이 고치는 곳
- `art-director`: 새 카드 만들기, `spec`·`evidence`·`acceptance` 고치기. 다른 역할의 `feedback`은 지우지 않는다.
- `pm`: 받은 카드를 처리하고 `status`를 바꾼다. 다른 곳(이슈·브랜치 안 문서)으로 온 요청은 카드로 옮겨 적는다.
- `implementer`: `status`를 `todo → doing → review → done`으로 바꾸고, 본문에 `구현:` 메모(패치 경로, 버전)를 덧붙인다. `spec`을 바꿔야 하면 고치지 말고 `feedback`에 `role: implementer`로 적는다.
- `eco-reviewer`·`ux-reviewer`: `feedback`에 자기 역할로 한 줄씩 덧붙인다.
- `developer`: `DEC-*` 카드에 결정을 적고 `done`.
- 누구든 카드를 바꾸면 `python3 tools/tasks.py --check`와 `--index`를 돌린다.

## 받은 일 보기 (모든 역할)
`python3 tools/tasks.py --inbox <역할>` — 그 역할이 맡은 끝나지 않은 카드 + 그 역할의 검토를 기다리는 카드. 역할별 시작 순서는 `docs/roles/<역할>.md`.

## 구현 대화가 읽는 순서
1. `python3 tools/tasks.py --owner developer` — 결정 대기 카드. 막히는 게 있으면 개발자에게 먼저 묻는다.
2. `python3 tools/tasks.py --owner implementer --status todo` — 할 일(우선순위 순). `depends_on`이 끝난 것부터.
3. 카드 하나를 `--full`로 읽고 `spec`대로 구현, `acceptance`로 확인, `review_roles`에게 검토, 결과를 `feedback`에 남기고 `status`를 바꾼다.
