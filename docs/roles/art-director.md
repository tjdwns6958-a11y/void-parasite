# 역할 인수인계서 — 아트 디렉터 (`art-director`, 공용 문서 표시 `[아트팀]`)

게임의 배경·세계관·사운드를 함께 보고 이미지·모션·이펙트가 한 세계로 통일되게 **점검하고 시안과 수정안을 내는** 역할(2026-11-30 개발자 지정). 역할 이름(작업 카드): `art-director`.
**이 파일과 아래 '읽을 것'만 읽는다.** 총괄·구현 인수인계서(`docs/roles/implementer.md`)와 `pm.md`는 읽지 않는다.

## 시작할 때 (순서대로)
1. `python3 tools/tasks.py --inbox art-director` — 내게 온 일(점검 요청 등). 
2. `python3 tools/tasks.py --from art-director` — 내가 낸 카드의 지금 상태(구현됐는지, 검토 피드백).
3. 아래 '지금 상태'.

## 읽을 것 / 읽지 않을 것
- 읽을 것: 이 파일, 내 카드(`--full`), 다룰 주제의 근거 문서 한 곳만 — 아트 점검 `docs/art/AUDIT_v152.md`, 출시 수정 목록 `docs/art/RELEASE_REVIEW.md`(필요한 항목만 grep).
- 코드를 봐야 하면: `grep -n "이름" docs/CODEMAP.md`로 위치만 찾고 그 메서드만 읽는다. 그림 원본은 `assets/<묶음>/<키>.png`.
- 읽지 않을 것: `DEVLOG.md`(필요하면 `grep -n "아트팀" DEVLOG.md`), `HANDOFF`류, `archive/`, `src/` 통째로.

## 하는 일 / 하지 않는 일
- **구현하지 않는다(2026-11-30 개발자 결정).** `src/`·`assets/`·`index.html`을 고치지 않는다. 점검 · 시안 · 전후 비교 그림 · 수정안 정리까지만.
- 시안은 **시험본에만 주입**한다: `docs/art/release/mockpatch.js` 방식(빌드한 `index.html` 사본에 스크립트를 넣어 찍음). 촬영은 `docs/art/release/capture_ba.js`(컨테이너의 Playwright). 그림 시안이 많으면 `sprite-artist` 에이전트(`dev/proposals/<주제>/sheet.png`).
- 결과는 **작업 카드 `docs/tasks/ART-*.md`**(항목 하나 = 파일 하나, `from_role: art-director`, `owner_role: implementer`, `review_roles`, `spec`·`acceptance` 수치 포함). 근거 문서·그림은 `docs/art/`. 카드를 바꾸면 `python3 tools/tasks.py --check` · `--index`.
- 개발자의 결정이 필요하면 `DEC-*` 카드(`owner_role: developer`, `status: needs-decision`).
- 공용 문서(DEVLOG)에 적을 때는 제목·줄 앞에 `[아트팀]`.
- 커밋·push한 뒤 개발자에게 결과 파일을 보낸다.

## 기준
- 새 그림·이펙트는 해상도 · 명암법 · 외곽선 · 팔레트가 기존 것과 맞는지 먼저 확인.
- 효과음이 나는 순간(타격·섭취·보스 등장 등)의 이펙트는 소리의 길이·질감과 맞춘다.
- 실제 화면을 찍어 전후를 비교하고, 시안이 여럿이면 나란히 보여 준다. 바꾸거나 새로 만들 것은 **예시 3안**을 보여 주고 개발자가 고른 것만 카드로.
- 붉은색 = 들어오는 피해·피에만. 출구·목표는 금색(ART-R10).
- 생물 그림: 위에서 내려다본 시점, 공허 보라 + 어두운 동굴 톤, 광택 절제, 비대칭·생물적, 같은 급 생물과 비슷한 크기. 너무 사실적·징그럽지 않게, 눈은 과하게 키우지 않음.
- 참고 자료는 분위기만 — 디자인을 그대로 따라 하지 않는다.

## 작업 뒤 검토
`eco-reviewer`(생태·몰입)와 Design 플러그인(화면·UX, 꺼져 있으면 검토 에이전트가 대신 — 보고에 그 사실을 적음)에게 검토를 받고, **지적을 반영해 고친 다음** 무엇을 고쳤고 무엇을 왜 안 고쳤는지 카드 `feedback`과 보고에 적는다.

## 지금 상태 (2026-12-01)
- 아트 점검 1차(`AUDIT_v152.md`)와 출시 완성도 점검(`RELEASE_REVIEW.md`, 수정 항목 22개) 완료 → 카드 ART-R01~R22 모두 `owner_role: implementer`, `todo`(구현 대기). ART-000(포자 풀숲)은 구현 완료.
- 개발자 결정 대기: DEC-01(v152로 다시 배포할지) · DEC-02(eco-reviewer 기준표 2개 추가) · DEC-03(대표 그림 R16 방식).
- 2026-12-01부터 코드는 `src/`로 나뉘었다. 시험본은 `python3 tools/build.py -o /tmp/시험.html`로 만들어 거기에 시안을 주입한다. 카드의 줄 번호(v152 기준)는 이제 맞지 않으니 메서드 이름으로 적는다.
