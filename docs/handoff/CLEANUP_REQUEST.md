# 코드 정리 요청서 (개발 총괄 → PM)

작성: 2026-12-01, 개발 총괄(구현 담당 대화). 기준 커밋: `de5ff0d`(브랜치 `ccr-f7e25b8b-06o06t`, v153 검토 중).

## 왜 필요한가
작업 한 번마다 토큰이 가장 많이 드는 곳은 **코드를 찾고 읽는 일**이다. 지금 구조에서는 다음 때문에 같은 내용을 반복해서 읽는다.

| 문제 | 수치 | 영향 |
|---|---|---|
| `index.html` 한 파일에 전부 | 1.01MB, 그중 base64 그림 0.32MB | grep 한 줄 결과가 수천 자(한 줄이 매우 긺) |
| 덮어쓰인 옛 메서드가 그대로 남음 | 메서드 501개 중 이름 중복 36개(`gnaAI`·`rekAI`·`flee`·`minBig`·`dexOpen` 등) | 어느 정의가 살아 있는지 매번 확인해야 함, 패치 앵커가 2번 걸림 |
| 패치가 앞 버전 위에 쌓이는 구조 | `dev/` 130개 폴더, 패치마다 문자열 앵커 | 고치려면 '지금 코드 그대로의 문자열'을 먼저 읽어 와야 함 |
| 한 줄에 수십 문장 | 메서드 하나가 1~3줄 | Read로 범위를 좁혀 읽을 수 없음 |
| 기록 문서가 김 | DEVLOG 1315줄 | 맥락 파악 때마다 많이 읽음 |
| 시험 스크립트 흩어짐 | `tools/` 224개 + 저장소 밖 `/home/claude/play` | 어떤 걸 써야 하는지 찾는 데 비용 |

## 요청 (우선순위 순)

### 1. 소스를 나누고, `index.html`은 빌드 결과로 (가장 큼)
- `src/`에 영역별 파일로 나눈다. 예: `src/core/`(설정 `C`, 공용 함수, 부팅), `src/scene/`(G 클래스 메서드를 영역별: `player.js`·`hud.js`·`ui_title.js`·`eco.js`·`monsters/kha.js`·`monsters/rek.js`·`monsters/zone2.js`·`bosses/*.js`·`floor.js`·`sound.js`·`pad.js`·`dex.js`…), `assets/`(base64 그림을 PNG 파일로).
- `tools/build.py` 하나로 `index.html`(한 파일, 그림 base64로 다시 넣음)을 만든다. **결과물은 지금처럼 한 파일**이어야 한다(아티팩트 배포가 한 파일).
- 클래스 메서드는 `Object.assign(G.prototype,{...})` 같은 방식이든 빌드 때 이어 붙이든 상관없다. 대신 **메서드 하나 = 한 곳**.
- 코드는 사람이 읽을 수 있게 줄을 나눈다(문장마다 줄바꿈 정도면 충분, 들여쓰기 2칸). 빌드 결과는 압축하지 않아도 된다.

### 2. 죽은 코드 정리
- 이름이 겹치는 메서드 36개는 **마지막 정의만 남기고** 지운다(지금 실제로 쓰이는 것이 마지막 정의).
- 프로토타입을 감싸는 훅(`(()=>{const P=G.prototype ... W('bite',...)})()` 형태, v142·v144·v147·v148·v149·v153)은 그대로 두되 `src/hooks/`로 모으고 무엇을 감싸는지 주석 한 줄.
- 더 이상 부르지 않는 옛 AI(`foe()`에서 낫그늘을 `khaAI2`로 보낸 뒤 남은 옛 낫그늘 분기 등)는 확인 후 지운다.

### 3. 패치 방식 끝내기
- 기준 커밋 이후로는 `dev/vNNN/vNNN_patch.py` 문자열 패치를 쓰지 않고 `src/`를 직접 고친다.
- `dev/` 아래 옛 패치·그림은 `archive/dev/`로 옮긴다(지우지 말 것 — DEVLOG가 경로를 가리킴). 앞으로 버전 기록용 그림은 `docs/vNNN/`에.
- HANDOFF의 '재빌드 루프'는 `python3 tools/build.py`로 바꾼다.

### 4. 코드 지도 `docs/CODEMAP.md`
- 파일별로 어떤 메서드가 있는지, 메서드마다 한 줄 설명.
- 몬스터마다: AI 메서드, 상태값(`m.st`) 목록과 뜻, 주요 필드(`hg` 배고픔, `hid` 숨음, `rest`, `dg` 소화 등).
- 생태: `ECO`·`ECOW`(관계 22개), `ecoNote`·`ecoSimRoom`·`ecoLive`·`ecoRot`·`ecoRemain`·`ecoRecap`, 도감 `VPDEX`(localStorage `vp_dex`).
- 전역: `VPS`(소리), `VPPAD`(패드), `VPDEX`, localStorage 키(`vp_save` `vp_rec` `vp_snd` `vp_seen` `vp_diff` `vp_q` `vp_dex` `vp_lq` `vp_err`).
- 시험용 창 변수: `__vpZ` `__vpNoSave` `__vpNoTitle` `__vpNoTree` `__vpCodeQ`.

### 5. 시험 한곳으로
- `tools/test/`에 정리하고, `/home/claude/play`(저장소 밖)에 의존하지 않게. 게임 파일 경로를 인자로 받게.
  - `roomscan.js`(방 16개 훑기) · `flow.js`(계통 p/c/v, `K=` 환경변수) · `fullx.js`(봇 전체 플레이, `ASSIST=1`) · `ecosim.js`(화면 밖 10분, 지금 scratchpad의 `eco151.js`) · 장면 녹화 예시 몇 개.
- `tools/test/run.sh vNNN` 한 번이면 방 훑기 + 흐름 3개가 돌고 통과/실패만 출력.
- 나머지 일회성 스크립트는 `archive/tools/`로.

### 6. 문서 줄이기
- DEVLOG는 v1~v140을 `archive/DEVLOG_v1-v140.md`로 옮기고, 본문은 최근 + 요약표.
- HANDOFF는 '지금 상태 · 구조 · 빌드/시험 방법 · 규칙'만 1~2쪽으로.

## 지켜야 할 것 (깨지면 안 됨)
- **동작이 똑같아야 한다.** 정리 전후로 같은 시드에서 확인:
  - 방 훑기 `vpErr 0 errs []`
  - 흐름 점검 p/c/v 모두 '처음부터'까지(가끔 기록 카드 단추 타이밍으로 한 번 실패 → 재실행으로 판단)
  - 화면 밖 10분 시뮬레이션의 개체 수 흐름이 같은 범위
- 결과물 `index.html` 한 파일, `<title>공허 기생충 vNNN</title>`과 `window.VP_VER` 유지.
- 위 localStorage 키 이름 유지(플레이어 저장 기록).
- 에이전트 문서(`.claude/agents/*.md`)와 `CLAUDE.md`가 가리키는 경로가 바뀌면 그 문서도 함께 고칠 것.
- 진행 중인 작업을 잃지 말 것: v152(유생 끼임·칠성장어 배고픔 등)와 v153(2구역 관계 8개·도감 탭)은 `de5ff0d`에 들어 있다. v154용 그림 시안은 `dev/proposals/`(채택: 감시자 B, 산호 2차 A, 빛 포자 A, 유생 B, 산호충 A)와 생성 스크립트 `tools/v116_sdf/v154_*.py`.

## 정리가 끝나면 알려 줄 것
- 새 구조 한 줄 요약, 빌드·시험 명령, 기준 커밋. 그 뒤 구현 대화에서 v152·v153 검토 마무리와 v154(그림·생태 소리)를 새 구조로 이어 간다.
