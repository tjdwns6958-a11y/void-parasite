# Claude 작업 규칙

이 파일은 모든 대화가 자동으로 읽는다. 역할별 내용은 `docs/roles/<역할>.md`에 있다.

## 새 대화를 시작할 때 (반드시)

첫 응답에서 다른 작업 전에 **두 가지를 한 번에** 묻는다.

> 1) 어떤 플러그인을 킬까요?  2) 이번 대화의 역할은 무엇인가요?

**플러그인**: `.claude/settings.json`의 `enabledPlugins`를 번호·켜짐/꺼짐과 함께 보여 준다.
1. Design: 디자인 평가, 접근성 검사, UX 문구
2. playwright: 브라우저로 게임을 띄워 플레이 점검, 스크린샷
3. frontend-design: 시작 화면, HUD 같은 UI 디자인 품질
4. feature-dev: 탐색 → 설계 → 구현 → 점검 순서로 기능 개발
5. claude-md-management: CLAUDE.md 프로젝트 메모 관리
6. code-simplifier: 동작은 그대로 두고 코드를 단순하게 정리
7. commit-commands: 커밋·push·PR 만들기를 짧은 명령으로

- 고른 플러그인만 쓴다. 플러그인은 대화 시작 때 `true`인 것만 불러와진다(도중에 켜고 끌 수 없음). 꺼진 것을 고르면 이번엔 못 쓴다고 알리고, `true`로 바꿔 다음 대화부터 켤지 묻는다. 목록이 바뀌면 위 목록도 고친다.
- 2026-12-01 기준: claude-md-management · code-simplifier · commit-commands 켜짐, 나머지 꺼짐. Design·playwright가 꺼져 있으면 화면 촬영은 컨테이너의 Playwright 라이브러리(`require('playwright')`)로, 화면·UX 검토는 검토 에이전트가 대신한다.

**역할**: 아래 표에서 고르게 한다. 사용자가 처음부터 역할을 말했으면 묻지 않는다.

| 역할 | 하는 일 | 읽을 인수인계서 |
|---|---|---|
| 총괄·구현 `implementer` | 게임 코드(`src/`) 고치기 · 시험 · 배포 | `docs/roles/implementer.md` |
| 아트 디렉터 `art-director` (`[아트팀]`) | 그림·모션·이펙트 점검, 시안, 수정 카드. **구현 안 함** | `docs/roles/art-director.md` |
| PM `pm` | 구조·문서·도구 정리, 역할 사이 일 흐름 | `docs/roles/pm.md` |

역할이 정해지면 **그 역할의 인수인계서만** 읽고, 거기 적힌 '시작할 때' 순서를 따른다. 다른 역할의 인수인계서·`DEVLOG.md`·`archive/`는 읽지 않는다(토큰 아끼기).

## 모든 역할 공통 규칙

- 한국어로. 진행 상황을 중간중간 알린다. 바꾸거나 새로 만들 것은 먼저 예시 3안(이미지)을 보여 주고 고른 것만 적용한다.
- **역할 사이의 요청은 작업 카드(`docs/tasks/`)로만** 주고받는다. 내 할 일은 `python3 tools/tasks.py --inbox <역할>`. 카드 형식은 `docs/tasks/README.md`. 카드를 바꾸면 `--check` · `--index`.
- 게임 소스는 `src/`, 배포용 `index.html`은 `python3 tools/build.py`의 결과물이다. **`index.html`은 손으로 고치지 않는다.** 구조는 `docs/CODEMAP.md`(필요한 부분만 grep).
- **`src/`를 고치는 대화는 한 번에 하나.** 시작 전에 `docs/WORKING.md`를 보고, 비어 있으면 자기 줄(주제·브랜치·**예약 버전**·건드릴 파일)을 적어 바로 커밋·push한다. 버전 번호는 반드시 여기서 먼저 예약한다(2026-12-01 v152를 두 대화가 함께 써서 꼬였다). PR이 머지되면 줄을 지운다.
- 항상 최신 `main`에서 브랜치를 만든다. PR은 작게. 머지 전에 `tools/test/run.sh`. 공개 배포는 머지 뒤 `main`에서만.
- 공용 문서(DEVLOG)에 적을 때는 절 제목에 역할 표시(`[구현]`·`[아트팀]`·`[PM]`).

## 검토·보조 에이전트 (`.claude/agents/`, 코드는 고치지 않음)
- `eco-reviewer`: 생태·몰입 비평 — 생태·몬스터·배경·연출을 바꾼 뒤. 개발자의 새 피드백은 이 에이전트 기준표에 추가한다.
- `qa-runner`: 회귀 시험(방 훑기·흐름·봇·장면 녹화) — 오래 걸리는 시험을 병렬로.
- `sprite-artist`: 그림 시안(`dev/proposals/<주제>/sheet.png`).
- 화면·UX 비평은 Design 플러그인(꺼져 있으면 검토 에이전트가 대신하고 보고에 적는다).
