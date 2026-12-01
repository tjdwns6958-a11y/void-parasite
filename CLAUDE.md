# Claude 작업 규칙

## 새 대화를 시작할 때 (반드시)
첫 응답에서 다른 작업 전에 **두 가지를 한 번에** 묻는다(이미 말한 것은 빼고): 1) 어떤 플러그인을 킬까요? 2) 이번 대화의 역할은?
- 플러그인: `docs/PLUGINS.md`를 읽고 그 절차대로. **새 대화는 클라우드 환경 `void-parasite`로(반드시).**
- 역할이 정해지면(아트팀 일·`ART-*` 카드면 아트 디렉터) **그 역할의 문서만** 묻지 않고 바로 읽고 시작 순서를 따른다. 다른 역할의 문서·`DEVLOG.md` 전체·`archive/`는 읽지 않는다.

| 역할 | 하는 일 | 읽을 문서 (이것만) |
|---|---|---|
| 총괄·구현 `implementer` | `src/`·시험·검토 반영·**PR 머지**·배포 | `docs/roles/implementer.md` |
| 아트 디렉터 `art-director` (`[아트팀]`) | 그림 시안→비평→저장. **게임에 적용 안 함** | `docs/art/RULES_ART.md` → `docs/art/HANDOFF_ART.md` |
| PM `pm` | 구조·문서·도구, 역할 사이 일 흐름 | `docs/roles/pm.md` |

## 공통 규칙
- 한국어로. 진행 상황을 중간중간 알린다. 바꾸거나 새로 만들 것은 먼저 예시 3안(이미지)을 보여 주고 고른 것만 적용.
- **역할 사이 요청은 작업 카드(`docs/tasks/`)로만.** 내 할 일 `python3 tools/tasks.py --inbox <역할>`, 형식 `docs/tasks/README.md`, 카드를 바꾸면 `--check`·`--index`.
- 개발자에게 묻는 것은 결정 카드(`DEC-*`)와 공개 배포 여부뿐. 그 밖은 역할 안에서 판단(2026-12-01 개발자 결정: 개입 최소).
- 소스는 `src/`, `index.html`은 `python3 tools/build.py` 결과물 — **손으로 고치지 않는다.** 구조는 `docs/CODEMAP.md`(필요한 부분만 grep).
- **`src/`를 고치는 대화는 한 번에 하나.** 시작 전 `docs/WORKING.md`: 비어 있으면 자기 줄(주제·브랜치·**예약 버전**·건드릴 파일)을 적어 바로 커밋·push. 버전 번호는 반드시 여기서 먼저 예약(2026-12-01 v152를 두 대화가 함께 써서 꼬였다). 머지되면 줄을 지운다.
- 항상 최신 `main`에서 브랜치, PR은 작게. `src/`를 바꾼 PR은 머지 전 `tools/test/run.sh`. 공개 배포는 머지 뒤 `main`에서만.
- 공용 문서(DEVLOG) 절 제목에 역할 표시(`[구현]`·`[아트팀]`·`[PM]`).
- 검토·보조 에이전트(`.claude/agents/`, 코드 안 고침): 부르기 전에 `docs/AGENT_USE.md`. 정리 PR은 머지 전 `doc-fidelity-reviewer` 반드시. 화면·UX 비평은 Design 플러그인(없으면 검토 에이전트). 개발자의 새 피드백은 해당 에이전트 기준표에 추가.

## 대화 마무리
- 언제: 카드·PR 하나 끝 / 사용자 메시지 약 30턴 / 앞부분 자동 요약 / 큰 파일·스크린샷을 많이 읽음.
- 순서: ① 역할 문서 '지금 상태'(아트팀은 `HANDOFF_ART.md`) 갱신 ② 카드 status·feedback ③ `WORKING.md` 내 줄 지우기 ④ 같은 PR에 넣어 커밋·PR·머지 ⑤ 새 대화 시작 문장(`HANDOFF.md`, `void-parasite` 환경) 안내.
