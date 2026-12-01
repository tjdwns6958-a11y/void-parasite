# 역할별 모델·생각 깊이 가이드 (2026-12-01)

역할과 역할별 문서는 `CLAUDE.md`의 '역할' 표(총괄·구현 `docs/roles/implementer.md` · 아트팀 `docs/art/RULES_ART.md`+`HANDOFF_ART.md` · PM `docs/roles/pm.md`)를 따른다. 이 문서는 **각 역할을 어떤 모델·생각 깊이(노력 수준)·장소에서 돌릴지**와 **새 대화를 여는 시작 지시문**만 정리한다.

- 원칙 1: 한 단계 낮게 시작하고, 결과가 아쉬울 때만 올린다.
- 원칙 2: 판단·설계는 Opus, 반복 실무는 Sonnet, 기록·정리는 Haiku.
- 원칙 3: 최종 결정은 개발자. Claude 디렉터는 조언자다.
- 원칙 4: 역할마다 대화를 나누고, 그 역할에 필요한 커넥터·플러그인만 켠다(토큰 절약).

## 한눈에 보기

| 역할 | 장소 | 모델 | 생각 깊이 | 켤 것 |
|---|---|---|---|---|
| 개발자(사람) | — | — | — | 최종 결정 |
| 메인 디렉터(총괄·기획 방향) | 채팅 앱 | Opus 5.5 | 높음 | GitHub(읽기) |
| 구현 — 설계·리팩터링·어려운 버그 | Claude Code (`void-parasite` 환경) | Opus 5.5 | 중간~높음 | feature-dev 또는 code-simplifier, commit-commands, playwright |
| 구현 — 작은 수정·카드 처리 | Claude Code (`void-parasite` 환경) | Sonnet 5.5 | 중간 | commit-commands, playwright |
| 아트 디렉터 대화(구현 안 함) | Claude Code (`void-parasite` 환경) | Opus 5.5 | 중간 | playwright, (Design) |
| `sprite-artist` 에이전트(SDF 시안) | Claude Code 서브에이전트 | Sonnet 5.5 | 중간 | — |
| 이미지 프롬프트 작성(외부 생성용) | 채팅 앱 | Sonnet 5.5 | 낮음~중간 | 웹 검색 |
| `eco-reviewer` 에이전트(생태·몰입 비평) | Claude Code 서브에이전트 | Sonnet 5.5 | 중간 | — |
| 화면·UX 비평(Design 플러그인) | Claude Code | Sonnet 5.5 | 중간 | Design |
| `qa-runner` 에이전트(회귀 시험) | Claude Code 서브에이전트 | Haiku 5.5 | 낮음 | playwright |
| 기획·밸런스(수치표·세부 기획) | 채팅 앱 | Sonnet 5.5 | 중간 (대규모 재설계는 Opus) | GitHub(읽기) |
| 내러티브(설정·대사·설명문) | 채팅 앱 | Sonnet 5.5 | 중간 | — |
| 사운드 목록·에셋 찾기 | 채팅 앱 | Haiku 5.5 | 낮음 | 웹 검색 |
| PM(구조·문서·작업 카드 정리, `docs/roles/pm.md`) | 채팅 앱 또는 Claude Code | Haiku 5.5 (우선순위 판단까지 맡기면 Sonnet) | 낮음 | GitHub, claude-md-management |

### 메모
- **그림 생성**: Hugging Face Spaces 그림 생성은 Claude 쪽에서 막혀 있다(2026-11-18 확인, gradio=none). 그림은 ① `sprite-artist`의 SDF 렌더러 시안, ② Claude 픽셀 목업, ③ 개발자가 웹에서 생성해 첨부 — 셋 중 하나로 만든다. 채팅 앱은 ③을 위한 프롬프트 작성 담당.
- **서브에이전트 모델 고정**: `.claude/agents/*.md` 머리말에 `model: sonnet`·`model: haiku`를 적으면 위 표대로 고정된다. 바꾸려면 개발자 확인 후 커밋.
- **커넥터 토글**: 채팅 앱은 대화마다 '+ → Connectors'로 켜고 끈다. Claude Code는 대화가 아니라 프로젝트(폴더)·환경 단위이고, 플러그인은 `.claude/settings.json`의 `enabledPlugins`로 정한다(`docs/PLUGINS.md` 참고).
- **GitHub 쓰기**: 채팅 앱의 GitHub 커넥터는 이 저장소에 쓰기 권한이 없다(2026-12-01 확인, 403). 채팅 앱 역할은 읽기만 하고, 커밋은 Claude Code 세션에서 한다.

## 시작 지시문 (새 대화 첫 메시지에 붙여 넣기)

### 메인 디렉터 (채팅 앱 · Opus 높음)
```
너는 '공허 기생충' 게임의 메인 디렉터(조언자)야. 최종 결정은 내가 한다.
GitHub tjdwns6958-a11y/void-parasite의 docs/roles/implementer.md 1절(지금 상태)과 docs/tasks/INDEX.md만 먼저 읽고
현재 상태를 5줄로 요약한 다음, 오늘 할 일 후보 3개를 우선순위와 이유를 붙여 제안해.
결정이 필요한 것은 선택지 3개로 보여 줘.
```

### 구현 (Claude Code · Opus/Sonnet 중간)
```
역할은 총괄·구현이야. docs/roles/implementer.md의 시작 순서대로 해:
docs/WORKING.md 확인 → 버전 예약 → python3 tools/tasks.py --inbox implementer.
카드의 spec·acceptance대로 src/만 고치고, tools/test/run.sh 통과 후 작은 PR로 올려.
```

### 아트 디렉터 (Claude Code · Opus 중간)
```
역할은 아트 디렉터야. docs/art/RULES_ART.md → docs/art/HANDOFF_ART.md를 읽고 시작해.
구현은 하지 않는다(src/·index.html 수정 금지). 시안 → 비평 → 수정 → 저장, 결과는 docs/tasks/ART-*.md 카드로.
```

### 이미지 프롬프트 (채팅 앱 · Sonnet 낮음~중간)
```
너는 이미지 프롬프트 담당이야. 내가 웹 이미지 생성기에 넣을 영어 프롬프트를 써 줘.
스타일: 2D 탑다운 픽셀아트, 공허 생태계, 보라·검정·형광 초록, 깔끔한 외곽선, 단색 배경.
이번 대상: (여기에 적기)
프롬프트 3안 + 각 안의 차이점 한 줄. 마음에 든 안은 docs/art/에 기록할 수 있게 정리해 줘.
```

### 기획·밸런스 (채팅 앱 · Sonnet 중간)
```
기획·밸런스 담당이야. GitHub의 docs/sim/ 결과와 DEVLOG 밸런스 기록을 읽고,
(주제)에 대한 수치 조정안을 표로 제안해. 계통 간·중간 보스 간 난이도는 비슷해야 한다.
바뀌는 수치는 '현재 → 제안 → 이유' 형식으로.
```

### 내러티브 (채팅 앱 · Sonnet 중간)
```
내러티브 작가야. 배경은 '공허' 생태계(원작 롤을 그대로 따를 필요는 없음).
(대상)의 설정·대사·도감 설명을 짧고 기괴하게, 코스믹 호러 느낌으로 3안 써 줘.
```

### PM (채팅 앱 또는 Claude Code · Haiku 낮음)
```
역할은 PM이야. docs/roles/pm.md의 시작 순서대로 python3 tools/tasks.py --inbox pm부터 보고,
결정과 변경을 역할 문서·DEVLOG에 정리하고 docs/tasks/ 카드 상태를 갱신해 줘. 새 결정은 하지 말고 기록만 해. 역할 기록 앞에는 [PM]을 붙여.
```

### 사운드 (채팅 앱 · Haiku 낮음)
```
사운드 목록 담당이야. (장면) 효과음·BGM 목록을 '순간 / 길이 / 질감' 표로 만들고,
무료로 쓸 수 있는 에셋 후보를 출처 링크와 함께 찾아 줘.
```
