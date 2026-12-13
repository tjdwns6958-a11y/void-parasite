---
name: vp-cards
description: 공허 기생충 작업 카드(docs/tasks/)를 읽기·만들기·고칠 때 — 필드, 역할 이름, 명령
---

# 작업 카드

**역할 사이 요청은 작업 카드로만.** 항목 하나 = 파일 하나(`docs/tasks/<id>.md`). 사람이 읽는 긴 설명 문서(`docs/art/*.md`)는 근거 자료이고, **할 일의 기준은 카드다.** 다른 곳(이슈·브랜치 안 문서)으로 온 요청은 카드로 옮겨 적는다.

## 명령
| 하는 일 | 명령 |
|---|---|
| 내 할 일(맡은 카드 + 내 검토 대기) | `python3 tools/tasks.py --inbox <역할>` |
| 결정 대기(개발자) | `python3 tools/tasks.py --inbox developer` |
| 카드 하나 전부 | `python3 tools/tasks.py --id <카드id>` (`--full`은 걸린 카드 전부를 쏟아내니 쓰지 않는다) |
| 전체 현황 | `python3 tools/tasks.py` |
| 카드를 바꾼 뒤(누구든 반드시) | `python3 tools/tasks.py --check` 그리고 `--index` |

## 역할 이름 (이 값만 쓴다)
`developer` 개발자(사람, 결정) · `art-director` 점검·시안·수정안, 구현 안 함 · `implementer` `src/`·빌드·시험·배포 · `pm` 구조·문서·도구·일 흐름, 게임 동작 안 바꿈 · `eco-reviewer` 생태·몰입 검토 에이전트 · `ux-reviewer` 화면·UX 검토(Design 플러그인, 없으면 검토 에이전트).

## 필드
```yaml
id: ART-R10            # 접두어 = 낸 쪽 (ART 아트 디렉터, IMP 구현, PM, DEC 개발자 결정, ECO/UX 검토자가 직접 낸 항목)
title: 한 줄 제목
from_role: art-director
owner_role: implementer        # developer면 결정 대기
review_roles: [eco-reviewer, ux-reviewer]
priority: P0 | P1 | P2
status: needs-decision | todo | doing | review | done | dropped
depends_on: [ART-R02]
where: [고칠 메서드·줄 번호 힌트]   # 줄 번호는 v152 기준, 이름으로 다시 찾을 것
evidence: [근거 그림 경로]
spec: [무엇을 어떻게 — 수치 포함]
acceptance: [끝났다고 볼 조건]
feedback:
  - role: eco-reviewer
    note: 지적 내용
    adopted: yes | no | spec | later   # yes 시안에 반영 · spec 구현 때 할 것으로 spec에 · later 이번 범위 밖 · no 안 함
    reason: no·later일 때 이유
```
본문(두 번째 `---` 아래)은 필요한 경우만 짧은 메모. YAML 값에 `: `가 들어가면 작은따옴표로 감싼다.

## 각 역할이 고치는 곳
- `art-director`: 새 카드, `spec`·`evidence`·`acceptance`. 다른 역할의 `feedback`은 지우지 않는다.
- `pm`: 받은 카드 처리·`status` 변경, 다른 곳 요청을 카드로 옮김.
- `implementer`: 할 일은 우선순위 순, `depends_on`이 끝난 것부터. `spec`대로 구현하고 끝나면 `acceptance`로 확인. `status` `todo → doing → review → done`, 본문에 `구현: vNNN — …`. `spec`을 바꿔야 하면 고치지 말고 `feedback`에 `role: implementer`로.
- `eco-reviewer`·`ux-reviewer`: `feedback`에 자기 역할로 한 줄씩.
- `developer`: `DEC-*` 카드에 결정을 적고 `done`.

## 일을 넘길 때
카드를 만든다(`from_role` = 내 역할, id 접두어). 그림이 필요하면 `owner_role: art-director`, 구조·문서 정리면 `owner_role: pm`, 구현이면 `implementer`.
개발자에게 묻는 것은 결정 카드(`DEC-*`)와 공개 배포 여부뿐(2026-12-01 개발자 결정: 개입 최소).
