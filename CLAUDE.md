# Claude 작업 규칙

모든 대화가 자동으로 읽는 공통 규칙. 역할별 내용은 역할 문서에 있다(아래 표).

## 새 대화를 시작할 때 (반드시)

첫 응답에서 다른 작업 전에 **두 가지를 한 번에** 묻는다(사용자가 이미 말한 것은 다시 묻지 않는다).

> 1) 어떤 플러그인을 킬까요?  2) 이번 대화의 역할은 무엇인가요?

### 플러그인
`.claude/settings.json`의 `enabledPlugins`를 번호·켜짐/꺼짐과 함께 보여 준다.
1. Design: 디자인 평가, 접근성 검사, UX 문구
2. playwright: 브라우저로 게임을 띄워 플레이 점검, 스크린샷
3. frontend-design: 시작 화면, HUD 같은 UI 디자인 품질
4. feature-dev: 탐색 → 설계 → 구현 → 점검 순서로 기능 개발
5. claude-md-management: CLAUDE.md 프로젝트 메모 관리
6. code-simplifier: 동작은 그대로 두고 코드를 단순하게 정리
7. commit-commands: 커밋·push·PR 만들기를 짧은 명령으로

- 고른 플러그인만 쓴다. 대화 시작 때 `true`인 것만 불러와진다(도중에 켜고 끌 수 없음). 꺼진 것을 고르면 이번엔 못 쓴다고 알리고, `true`로 바꿔 다음 대화부터 켤지 묻는다. 목록이 바뀌면 위 목록도 고친다.
- 2026-12-01 기준(**정리 단계, 최소 구성** — 개발자 지시로 정리에 필요한 것만 켬): claude-md-management(CLAUDE.md·문서 정리) · code-simplifier(코드 정리) 켜짐, 나머지 꺼짐. 커밋·PR은 `git`·`gh`로 직접, 시험은 `tools/test/`(컨테이너의 Playwright 라이브러리)로 하므로 commit-commands·playwright 플러그인은 필요 없다. 화면을 직접 조작해야 하면 playwright, 기능 개발이면 feature-dev(화면 검토는 Design)를 켠다.
- **새 대화는 클라우드 환경 `void-parasite`로 연다(반드시).** 기본 환경에서는 `true`여도 플러그인이 불러와지지 않는다. `void-parasite` 환경의 시작 스크립트가 `true`인 플러그인을 설치한다(켜고 끌 때는 `settings.json`만 고치면 됨). 네트워크는 GitHub·`cdnjs.cloudflare.com`·패키지 저장소·MCP 서버만 허용. 스크립트·허용 주소는 claude.ai Settings → Environments.
- 첫 응답에서 스킬 목록에 플러그인 스킬이 실제로 있는지 확인하고, 없으면 알리고 환경이 `void-parasite`인지 확인한다.
- playwright가 없으면 화면 촬영은 컨테이너의 Playwright 라이브러리(`require('playwright')`)로, Design이 없으면 화면·UX 검토는 검토 에이전트가 대신한다(보고에 적는다).

### 역할
| 역할 | 하는 일 | 읽을 문서 (이것만) |
|---|---|---|
| 총괄·구현 `implementer` | 게임 코드(`src/`) 고치기 · 시험 · 검토 반영 · **PR 머지** · 배포 | `docs/roles/implementer.md` |
| 아트 디렉터 `art-director` (`[아트팀]`) | 그림 시안 → 비평 → 수정 → 저장. **게임에 적용하지 않음** | `docs/art/RULES_ART.md` → `docs/art/HANDOFF_ART.md` |
| PM `pm` | 구조·문서·도구 정리, 역할 사이 일 흐름 | `docs/roles/pm.md` |

- 역할이 정해지면(아트팀 일·`ART-*` 카드를 시켰으면 아트 디렉터) **그 역할의 문서만** 묻지 않고 바로 읽고, 거기 적힌 시작 순서를 따른다. 다른 역할의 문서 · `DEVLOG.md` 전체 · `archive/`는 읽지 않는다.
- 대화를 마치기 전에 자기 역할 문서의 '지금 상태'(아트팀은 `HANDOFF_ART.md`)를 갱신해 같은 PR에 넣는다.

## 모든 역할 공통 규칙

- 한국어로. 진행 상황을 중간중간 알린다. 바꾸거나 새로 만들 것은 먼저 예시 3안(이미지)을 보여 준다.
- **역할 사이의 요청은 작업 카드(`docs/tasks/`)로만** 주고받는다. 내 할 일은 `python3 tools/tasks.py --inbox <역할>`. 형식은 `docs/tasks/README.md`. 카드를 바꾸면 `--check` · `--index`.
- 개발자에게 묻는 것은 결정 카드(`DEC-*`)와 공개 배포 여부. 그 밖은 역할 안에서 판단해 진행한다(2026-12-01 개발자 결정: 개입은 최소로).
- 게임 소스는 `src/`, 배포용 `index.html`은 `python3 tools/build.py`의 결과물. **`index.html`은 손으로 고치지 않는다.** 구조는 `docs/CODEMAP.md`(필요한 부분만 grep).
- **`src/`를 고치는 대화는 한 번에 하나.** 시작 전에 `docs/WORKING.md`를 보고, 비어 있으면 자기 줄(주제·브랜치·**예약 버전**·건드릴 파일)을 적어 바로 커밋·push. 버전 번호는 반드시 여기서 먼저 예약한다(2026-12-01 v152를 두 대화가 함께 써서 꼬였다). 머지되면 줄을 지운다.
- 항상 최신 `main`에서 브랜치. PR은 작게. `src/`를 바꾼 PR은 머지 전에 `tools/test/run.sh`. 공개 배포는 머지 뒤 `main`에서만.
- 공용 문서(DEVLOG)에 적을 때는 절 제목에 역할 표시(`[구현]` · `[아트팀]` · `[PM]`).

## 검토·보조 에이전트 (`.claude/agents/`, 코드는 고치지 않음)
- `eco-reviewer` 생태·몰입 · `qa-runner` 회귀 시험 · `sprite-artist` 그림 시안 · `palette-auditor` 색·밝기 · `pixel-craft-reviewer` 픽셀 기본기 · `readability-reviewer` 폰 가독성 · `doc-economy-reviewer` 문서 경제성 · `code-structure-reviewer` 코드 구조 · `doc-fidelity-reviewer` 문서 내용 보존(정리 PR 머지 전 반드시).
- **에이전트를 부르기 전에 `docs/AGENT_USE.md`**(언제 쓰고 말지, 부르는 법, 정리 작업의 에이전트 순서).
- 화면·UX 비평은 Design 플러그인(없으면 검토 에이전트). 개발자의 새 피드백은 해당 에이전트 기준표에 추가한다.
