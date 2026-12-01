# Claude 작업 규칙

## 새 대화를 시작할 때 (반드시)

새 대화의 첫 응답에서는 다른 작업을 시작하기 전에 먼저 이렇게 물어본다:

> 어떤 플러그인을 킬까요?

질문과 함께 이 저장소에 설정된 플러그인 목록(`.claude/settings.json`의 `enabledPlugins`)을 번호를 붙이고 지금 켜짐/꺼짐 상태와 함께 보여 준다.

1. Design: 디자인 평가, 접근성 검사, UX 문구
2. playwright: 브라우저로 게임을 띄워 플레이 점검, 스크린샷
3. frontend-design: 시작 화면, HUD 같은 UI 디자인 품질
4. feature-dev: 탐색 → 설계 → 구현 → 점검 순서로 기능 개발
5. claude-md-management: CLAUDE.md 프로젝트 메모 관리(점검·정리·대화에서 배운 것 반영)
6. code-simplifier: 동작은 그대로 두고 코드를 단순하게 정리(안 쓰는 코드·중복 정리)
7. commit-commands: 커밋·push·PR 만들기를 짧은 명령으로

- 사용자가 고른 플러그인만 이번 대화에서 쓴다. 고르지 않은 플러그인의 스킬과 명령은 쓰지 않는다.
- 플러그인은 대화가 시작될 때 `.claude/settings.json`에서 `true`인 것만 불러와진다. 대화 도중에는 켜고 끌 수 없다.
- 꺼져 있는(`false`) 플러그인을 고르면, 이번 대화에서는 쓸 수 없다고 알리고 `true`로 바꿔 커밋·머지해서 다음 대화부터 켜지게 할지 묻는다.
- 켜져 있는 플러그인을 다음 대화부터 아예 끄려면 해당 항목을 `false`로 바꾼다. 사용자가 원하면 그렇게 고친다.
- 2026-12-01 저녁 기준(기능 개발 단계 — 남은 P1 UI 카드, 개발자 지시로 총괄이 고름): Design, playwright, feature-dev, claude-md-management, commit-commands가 켜져 있고 frontend-design, code-simplifier는 꺼져 있다. Design은 카드의 `ux-reviewer` 검토를 맡고, frontend-design은 아트 디렉터 카드에 디자인이 이미 정해져 있어 껐다.
- 메인 디렉터(총괄) 추천 조합: 정리 단계는 playwright·claude-md-management·code-simplifier·commit-commands, 기능 개발 단계는 code-simplifier 대신 feature-dev.
- **새 대화는 클라우드 환경 `void-parasite`로 연다(반드시).** 클라우드 세션은 `settings.json`의 `enabledPlugins`를 읽기만 하고 플러그인을 설치하지 않는다. 기본 환경(Default)에서는 `true`여도 불러와지지 않는다(2026-12-01 확인: 마켓플레이스는 받지만 설치 목록 `~/.claude/plugins/installed_plugins.json`이 비어 있고, 플러그인을 불러오는 단계가 마켓플레이스를 받기 전에 끝난다).
  - `void-parasite` 환경의 시작 스크립트가 Claude가 켜지기 전에 `settings.json`에서 `true`인 플러그인만 골라 `claude plugin install <이름> --scope user`로 설치한다. 그래서 켜고 끌 때는 `settings.json`만 고치면 된다.
  - 이 환경의 네트워크는 GitHub 관련 주소, `cdnjs.cloudflare.com`, 패키지 저장소, MCP 서버만 허용한다. 다른 주소가 막히면 그 주소만 추가한다.
  - 스크립트나 허용 주소는 claude.ai의 Settings → Environments에서 고친다.
- 첫 응답에서 스킬 목록에 플러그인 스킬이 실제로 있는지 확인한다. 없으면 그 사실을 알리고, 환경이 `void-parasite`인지 확인한다.
- playwright가 불러와지지 않았을 때: 화면 촬영은 컨테이너에 설치된 Playwright 라이브러리(`require('playwright')`, `tools/`·`docs/art/release/capture_ba.js`)로 한다. Design이 꺼져 있는 동안 화면·UX 검토는 검토 에이전트가 대신 맡는다.
- 설정 목록이 바뀌면 위 목록도 함께 고친다.

## 아트팀 대화 (자동으로 읽는다)

- 개발자가 이 대화를 **아트팀(아트 디렉터)** 으로 지정했거나 아트 카드(`ART-*`)·그림 시안 일을 시켰다면, 사용자에게 묻지 않고 **먼저 `docs/art/RULES_ART.md`를 읽고, 이어서 `docs/art/HANDOFF_ART.md`를 읽은 뒤** 시작한다. 한 차례가 끝나거나 대화가 끝나기 전에 `HANDOFF_ART.md`를 갱신해 저장한다.
- 이 절은 위 '새 대화를 시작할 때'의 플러그인 질문과 함께 적용한다(플러그인 질문을 먼저 하되, 아트팀이면 읽기는 묻지 않고 바로 한다).

## 역할 분담

- **구현·총괄: 메인 Claude.** 패치 작성, 플레이 시험, 커밋, 배포, 보고를 맡는다.
  - **PR 머지도 총괄이 직접 한다(2026-12-01 개발자 결정: 개발자 개입은 최소로).** `tools/test/run.sh` 통과·검토 반영·충돌 없음을 확인한 뒤 머지하고 `WORKING.md` 줄을 지운다. 개발자 결정이 필요한 것(`DEC-*` 카드, 공개 배포 여부)만 묻는다.
- **게임 아트 디렉터: 메인 Claude (2026-11-30 개발자 지정).** 게임의 배경, 세계관, 사운드를 함께 고려해 이미지·모션·이펙트가 한 세계로 통일되도록 작업을 맡는다.
  - **아트 디렉터 대화는 구현하지 않는다(2026-11-30 개발자 결정).** 점검·시안·전후 비교 그림·수정안 정리까지만 하고, `index.html`은 고치지 않는다. 시안은 시험본에만 주입한다(`docs/art/release/mockpatch.js` 방식).
  - 결과는 **작업 카드 `docs/tasks/ART-*.md`**(항목 하나 = 파일 하나, `from_role`·`owner_role`·`review_roles`·`feedback` 필드)로 남긴다. 근거 문서·그림은 `docs/art/`. 커밋·push한 뒤 개발자에게 파일로 보낸다.
  - 공용 문서(DEVLOG·HANDOFF)에 적을 때는 제목·줄 앞에 `[아트팀]`을 붙여 다른 역할의 기록과 섞이지 않게 한다.
  - 새 그림·이펙트를 넣기 전에 해상도, 명암법, 외곽선, 팔레트가 기존 것과 맞는지 먼저 확인한다.
  - 효과음이 나는 순간(타격·섭취·보스 등장 등)의 이펙트는 소리의 길이·질감과 맞춘다.
  - playwright로 실제 화면을 찍어 전후를 비교하고, 시안이 여럿이면 나란히 보여 준다.
  - 작업 뒤에는 `eco-reviewer`(생태·몰입)와 Design 플러그인(화면·UX)에게 검토를 받고, **지적을 반영해 수정한 다음** 무엇을 고쳤고 무엇을 왜 고치지 않았는지 보고한다.
  - 아트 통일성 점검 결과와 기준은 `docs/art/`에 남긴다.
- **생태·몰입 비평: `eco-reviewer` 에이전트(`.claude/agents/eco-reviewer.md`).** 몬스터 행동, 먹이 관계, 배경·분위기가 '살아 있는 공허 생태계'로 느껴지는지 정해진 기준으로 비평한다. 코드는 고치지 않는다.
  - 생태·몬스터·배경·연출을 바꾸는 작업은 구현 뒤에 이 에이전트에게 검토를 맡기고, 지적을 반영하거나 반영하지 않은 이유를 보고에 적는다.
  - 개발자가 새 피드백을 주면 그 원칙을 에이전트 기준표에 추가한다.
- **회귀 시험: `qa-runner` 에이전트(`.claude/agents/qa-runner.md`).** 방 훑기·세 계통 흐름 점검(`tools/test/`)·봇 전체 플레이·장면 녹화를 돌려 통과/실패와 수치만 보고한다. 오래 걸리는 시험을 메인 작업과 병렬로 돌릴 때 쓴다. 코드는 고치지 않는다.
- **그림 시안: `sprite-artist` 에이전트(`.claude/agents/sprite-artist.md`).** SDF 렌더러로 여러 안을 만들어 `dev/proposals/<주제>/sheet.png`로 비교하고 추천안을 고른다. 게임에 넣는 일은 메인이 한다.
- 구현은 메인 한 곳에서만 한다(아래 '여러 대화가 동시에 작업할 때'). 병렬로 돌리는 것은 비평·시험·시안뿐이다.
- **화면·UX 비평: Design 플러그인**(디자인 비평, 사용자 리서치, 피드백 정리). 화면 구성, 글자, 버튼, 접근성을 검토할 때 쓴다. 플러그인이 불러와지지 않은 대화에서는 검토 에이전트가 대신 맡고, 보고에 그 사실을 적는다.

## 역할별 작업 카드 (`docs/tasks/`)

- 역할(개발자·아트 디렉터·구현·생태 검토·화면 검토)이 낸 수정사항은 한 문서에 섞지 않고 카드 하나씩 따로 둔다. 형식과 역할별로 고칠 수 있는 필드는 `docs/tasks/README.md`.
- **중앙 코드 에이전트(구현 대화)는 시작할 때** `python3 tools/tasks.py --owner developer`(결정 대기)와 `--owner implementer --status todo`(할 일)를 먼저 읽고, 카드의 `spec`·`acceptance`대로 구현하고, `review_roles`에게 검토받아 `feedback`·`status`를 갱신한다.
- 카드를 바꾸면 `python3 tools/tasks.py --check`와 `--index`.

## 여러 대화가 동시에 작업할 때 (꼬임 방지)

게임 소스는 `src/`(영역별 파일)이고, 배포용 `index.html`은 `python3 tools/build.py`가 만드는 결과물이다(2026-12-01 정리). 구조는 `docs/CODEMAP.md`.

- **`src/`를 고치는 구현은 한 번에 한 대화만 한다.** 다른 대화는 점검·시안·문서만 한다.
- **구현을 시작하기 전에 `docs/WORKING.md`를 확인한다.** 다른 대화가 '작업 중'이면 시작하지 말고 개발자에게 묻는다. 비어 있으면 자기 줄(대화 주제, 브랜치, 예약한 버전 번호, 건드릴 파일·메서드)을 적어 바로 커밋·push한 뒤 시작한다. PR이 머지되면 그 줄을 지운다.
- **버전 번호는 시작할 때 `docs/WORKING.md`의 '예약 버전' 칸에 먼저 적어 예약한다(반드시).** 예약된 번호는 다른 대화가 쓰지 않는다. 2026-12-01 v152를 아트·생태 두 대화가 함께 써서 기록이 꼬였다.
- **`index.html`은 손으로 고치지 않는다.** `src/`를 고치고 빌드한다. 문자열 패치(`dev/vNNN/vNNN_patch.py`)는 쓰지 않는다(옛 패치는 `archive/dev/`).
- **항상 최신 `main`에서 브랜치를 만든다.** 충돌은 `src/` 파일에서 보통의 git 충돌로 풀고, `index.html`은 충돌난 쪽을 버리고 다시 빌드한다.
- **메서드 하나 = 한 곳.** 같은 이름의 메서드를 두 곳에 만들면 `tools/build.py`가 멈춘다(`python3 tools/dupcheck.py`로 미리 확인). 새 메서드 위에는 `// 한 줄 설명`을 달고 `python3 tools/codemap.py`.
- **머지 전에 `tools/test/run.sh`**(빌드 + 방 훑기 + 흐름 p/c/v)를 통과시킨다.
- **PR은 작게 나눠 빨리 머지한다. 공개 게임 배포는 머지한 뒤 `main`에서만 한다.**
- 버전 번호(`python3 tools/build.py --ver vNNN`), DEVLOG 절 번호, HANDOFF는 머지할 때 최신 `main` 기준으로 다시 맞춘다.
