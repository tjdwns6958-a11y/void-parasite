# 플러그인·환경 — 개발자 결정 (원문 그대로)

- 2026-12-02 기준(**새 게임 기획 단계**, 개발자 지시): **Design만 켜짐**(사용자 조사·UX 문구·디자인 비평), 나머지 꺼짐. 구현·정리로 돌아오면 필요한 것만 다시 켠다(정리 = claude-md-management·code-simplifier, 기능 개발 = feature-dev, 화면 조작 = playwright). 커밋·PR은 `git`·`gh`로 하니 commit-commands는 불필요.
- **새 대화는 클라우드 환경 `void-parasite`로 연다(반드시).** 기본 환경에서는 `true`여도 플러그인이 불러와지지 않는다. `void-parasite` 환경의 시작 스크립트가 `true`인 플러그인을 설치한다(켜고 끌 때는 `settings.json`만 고치면 됨). 네트워크는 GitHub·`cdnjs.cloudflare.com`·패키지 저장소·MCP 서버만 허용. 스크립트·허용 주소는 claude.ai Settings → Environments.
