# 역할 인수인계서 — 총괄·구현 (`implementer`)

게임 코드를 고치고, 시험하고, 배포하는 역할. 역할 이름(작업 카드): `implementer`.
**이 파일과 아래 '읽을 것'만 읽는다.** 다른 역할의 인수인계서(`docs/roles/art-director.md`, `pm.md`)는 읽지 않는다.

## 시작할 때 (순서대로)
1. `docs/WORKING.md` — 다른 대화가 `src/`를 고치는 중이면 시작하지 말고 개발자에게 묻는다. 비어 있으면 자기 줄(주제·브랜치·**예약 버전**·건드릴 파일)을 적어 바로 커밋·push.
2. `python3 tools/tasks.py --inbox developer` — 결정 대기. 내 일을 막는 게 있으면 개발자에게 먼저 묻는다.
3. `python3 tools/tasks.py --inbox implementer` — 내 할 일(우선순위 순, `depends_on`이 끝난 것부터). 카드 하나는 `--full`로.
4. 아래 '지금 상태'.

## 읽을 것 / 읽지 않을 것
- 읽을 것: 이 파일, 맡은 카드(`--full`), 고칠 메서드가 있는 `src/` 파일. 메서드 위치는 `grep -n "이름" docs/CODEMAP.md`로 **필요한 줄만** 찾는다(CODEMAP 통째로 읽지 않기).
- 필요할 때만: `docs/art/IMPL_HANDOFF.md`(아트 카드의 사람용 요약 — 카드와 다르면 카드가 기준), 카드 `evidence`의 그림.
- 읽지 않을 것: `DEVLOG.md` 전체(필요하면 `grep -n "^## " DEVLOG.md` 후 그 절만), `archive/`, `docs/art/` 나머지, 다른 역할의 인수인계서.

## 지금 상태 (2026-12-01)
| 항목 | 상태 |
|---|---|
| 공개된 게임 | **v151** — https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, public) |
| 코드 | **v153 (검토 중, 공개 전)** = v152(아트: 포자 풀숲 테두리) + v152(생태: 유생 끼임·칠성장어 배고픔·진드기 재생·땅울음 알림·개구리 재생) + v153(2구역 먹이 관계 22개·도감 1/2구역 탭, 설계서 `docs/v153/DESIGN.md`) |
| 다음 할 일 | ① v152(생태)·v153 검토 마무리, DEVLOG 138-1·138-2절 채우기 ② v154: 그림 시안 채택분(`dev/proposals/` — 감시자 B · 산호 2차 A · 빛 포자 A · 유생 B · 산호충 A, 생성 `tools/v116_sdf/v154_*.py`) + 생태 소리 ③ 아트 카드 ART-R01~R22(`--inbox implementer`) ④ 옛 보스 조각 `src/scene/bosses/legacy.js`와 부르는 자리(`kill`·`bite`의 em/rw 분기) 정리 |

## 작업 방법
1. 최신 `main`에서 브랜치. `src/`를 고친다(`index.html`은 손대지 않음 — 빌드 결과). 새 메서드 위에는 `// 한 줄 설명`.
2. `python3 tools/build.py` → `index.html`. 버전 올리기 `--ver vNNN`(WORKING.md에 예약한 번호).
3. `tools/test/run.sh` → 방 훑기 + 흐름 p/c/v. 생태를 건드렸으면 `ECO=1`. 봇 전체 플레이·장면 녹화는 `qa-runner` 에이전트에게 맡겨 병렬로.
4. `python3 tools/codemap.py`(메서드가 늘거나 바뀌었으면) · `python3 tools/dupcheck.py`.
5. 생태·몬스터·배경·연출을 바꿨으면 `eco-reviewer`, 화면·글자·버튼이면 Design 플러그인(꺼져 있으면 검토 에이전트) — 카드 `review_roles`대로. 지적은 카드 `feedback`에 남기고 `status`를 바꾼다(`todo → doing → review → done`). 카드를 바꾸면 `python3 tools/tasks.py --check` · `--index`.
6. DEVLOG에 `## NNN. [구현] vNNN · 제목` 절 하나. 버전 기록 그림은 `docs/vNNN/`.
7. 작은 PR → 머지되면 WORKING.md 줄 지우기.

## 공개(배포) — 머지한 뒤 `main`에서만
- `python3 tools/build.py --min` → `dist/index.html`(약 1.0MB).
- `mcp__claude-artifacts__publish_files`: slug 위 값, `base_version`은 `get_artifact`로 확인한 최신 id, `shared_live:"public"`, `artifact_title`은 현재 제목, `title` "공허 기생충 vNNN", files `[{as:"index.html", path:<dist/index.html 절대 경로>}]`.
- 위 '지금 상태'의 공개 버전을 고친다.

## 코드 구조 한눈에 (자세한 건 `docs/CODEMAP.md`에서 grep)
- `src/order.txt` 순서로 이어 붙임. `!class` ~ `!end` 사이(`src/scene/**`)는 `class G` 몸체 조각. 메서드 하나 = 한 곳(겹치면 빌드 거부).
- 몬스터 AI = `this[m.k + 'AI']`(낫그늘만 `khaAI2`). 지금 나오는 보스: 중간 `hcr`·`gdk`·`obs`, 최종 `sw`.
- 훅 `src/hooks/`는 순서 중요. 그림 `assets/<묶음>/<키>.png` ↔ 코드 `'asset:<묶음>/<키>.png'`.

## 개발자 규칙
- 한국어로. 진행 상황을 중간중간 알린다.
- 바꾸거나 새로 만들 것은 **먼저 예시 3안(이미지)을 보여 주고 고른 것만 적용**.
- GitHub·Hugging Face는 적극적으로. 그 밖의 도구는 먼저 물어본다.
- 참고 자료(테라리아, 리그 오브 레전드 '공허')는 분위기만. 디자인·스킬을 따라 하지 않는다.
- 일반 몬스터 디자인: 모양(실제 동물 바탕)을 먼저, 색은 공허 분위기에. 너무 사실적·징그럽지 않게, 눈은 과하게 키우지 않음, 시안은 실제 바닥 위 + 게임 크기로.

## 다른 역할에 일을 넘길 때
작업 카드를 만든다(`docs/tasks/README.md` 형식, `from_role: implementer`, id 접두어 `IMP-`). 예: 그림 점검이 필요하면 `owner_role: art-director`, 구조 정리가 필요하면 `owner_role: pm`.
