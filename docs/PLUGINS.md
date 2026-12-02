# 플러그인 · 클라우드 환경

`CLAUDE.md` '새 대화를 시작할 때'의 플러그인 절차. 새 대화의 첫 응답에서 이 파일을 읽는다.

## 개발자 결정 (원문 그대로)
- 2026-12-02 기준(**새 게임 기획 단계** — 개발자가 공허 기생충을 마무리하고 다음 게임 기획으로 넘어가며 지시): **Design만 켜짐**(사용자 조사·조사 결과 정리·UX 문구·디자인 비평이 기획에 쓸모), 나머지(playwright · frontend-design · feature-dev · claude-md-management · code-simplifier · commit-commands)는 꺼짐. 구현·정리·시험 단계로 돌아오면 필요한 것만 다시 켠다(정리 = claude-md-management · code-simplifier, 기능 개발 = feature-dev, 화면 조작 = playwright). 커밋·PR은 `git`·`gh`로 직접 하므로 commit-commands는 필요 없다.
- **새 대화는 클라우드 환경 `void-parasite`로 연다(반드시).** 기본 환경에서는 `true`여도 플러그인이 불러와지지 않는다. `void-parasite` 환경의 시작 스크립트가 `true`인 플러그인을 설치한다(켜고 끌 때는 `settings.json`만 고치면 됨). 네트워크는 GitHub·`cdnjs.cloudflare.com`·패키지 저장소·MCP 서버만 허용. 스크립트·허용 주소는 claude.ai Settings → Environments.

## 첫 응답에서 할 일
`.claude/settings.json`의 `enabledPlugins`를 번호·켜짐/꺼짐과 함께 보여 준다.
1. Design: 디자인 평가, 접근성 검사, UX 문구
2. playwright: 브라우저로 게임을 띄워 플레이 점검, 스크린샷
3. frontend-design: 시작 화면, HUD 같은 UI 디자인 품질
4. feature-dev: 탐색 → 설계 → 구현 → 점검 순서로 기능 개발
5. claude-md-management: CLAUDE.md 프로젝트 메모 관리
6. code-simplifier: 동작은 그대로 두고 코드를 단순하게 정리
7. commit-commands: 커밋·push·PR 만들기를 짧은 명령으로

- 고른 플러그인만 쓴다. 대화 시작 때 `true`인 것만 불러와진다(도중에 켜고 끌 수 없음). 꺼진 것을 고르면 이번엔 못 쓴다고 알리고, `true`로 바꿔 다음 대화부터 켤지 묻는다. 목록이 바뀌면 위 목록도 고친다.
- 첫 응답에서 스킬 목록에 플러그인 스킬이 실제로 있는지 확인하고, 없으면 알리고 환경이 `void-parasite`인지 확인한다.
- playwright가 없으면 화면 촬영은 컨테이너의 Playwright 라이브러리(`require('playwright')`)로, Design이 없으면 화면·UX 검토는 검토 에이전트가 대신한다(보고에 적는다).
