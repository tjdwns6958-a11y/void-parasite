---
name: vp-start
description: 공허 기생충 새 대화 첫 응답에서 반드시 — 플러그인·역할 묻기, 역할 문서만 읽기
---

# 새 대화 시작

## 1. 첫 응답 (다른 작업 전에, 두 가지를 한 번에 묻는다 — 이미 말한 것은 뺀다)
1) 어떤 플러그인을 킬까요? 2) 이번 대화의 역할은?

플러그인 질문에는 `.claude/settings.json`의 `enabledPlugins`를 번호·켜짐/꺼짐과 함께 보여 준다: 1 Design(디자인 평가·접근성·UX 문구) · 2 playwright(게임을 띄워 플레이 점검·스크린샷) · 3 frontend-design(시작 화면·HUD 디자인 품질) · 4 feature-dev(탐색→설계→구현→점검 기능 개발) · 5 claude-md-management(CLAUDE.md 관리) · 6 code-simplifier(동작 그대로 코드 단순화) · 7 commit-commands(커밋·push·PR 짧은 명령).

- 고른 플러그인만 쓴다. 대화 시작 때 `true`인 것만 불러와진다(도중에 켜고 끌 수 없음). 꺼진 것을 고르면 이번엔 못 쓴다고 알리고, `true`로 바꿔 다음 대화부터 켤지 묻는다. 목록이 바뀌면 위 목록도 고친다.
- 첫 응답에서 스킬 목록에 플러그인 스킬이 실제로 있는지 확인하고, 없으면 알리고 환경이 `void-parasite`인지 확인한다.
- playwright가 없으면 화면 촬영은 컨테이너의 Playwright 라이브러리(`require('playwright')`)로, Design이 없으면 화면·UX 검토는 검토 에이전트가 대신한다(보고에 적는다).

## 2. 역할이 정해지면
`CLAUDE.md` 역할표의 문서**만** 묻지 않고 바로 읽고 그 문서의 '시작할 때' 순서를 따른다(아트팀 일·`ART-*` 카드면 아트 디렉터). 다른 역할의 문서·`DEVLOG.md` 전체·`archive/`는 읽지 않는다. 절차가 필요해지면 그때 해당 `vp-*` 스킬을 쓴다.

## 개발자 결정 (원문 그대로)
- 2026-12-02 기준(**새 게임 기획 단계**, 개발자 지시): **Design만 켜짐**(사용자 조사·UX 문구·디자인 비평), 나머지 꺼짐. 구현·정리로 돌아오면 필요한 것만 다시 켠다(정리 = claude-md-management·code-simplifier, 기능 개발 = feature-dev, 화면 조작 = playwright). 커밋·PR은 `git`·`gh`로 하니 commit-commands는 불필요.
- **새 대화는 클라우드 환경 `void-parasite`로 연다(반드시).** 기본 환경에서는 `true`여도 플러그인이 불러와지지 않는다. `void-parasite` 환경의 시작 스크립트가 `true`인 플러그인을 설치한다(켜고 끌 때는 `settings.json`만 고치면 됨). 네트워크는 GitHub·`cdnjs.cloudflare.com`·패키지 저장소·MCP 서버만 허용. 스크립트·허용 주소는 claude.ai Settings → Environments.
