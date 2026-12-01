# 인수인계 (HANDOFF)

> **새 구현 대화는 먼저 `docs/handoff/NEXT_SESSION.md`를 읽는다**(2026-12-01 인계: v154·v155 검토·머지 남음).

마지막 갱신: 2026-12-01 (코드 정리 직후). 예전 인수인계서(v33~v152 버전 표, 개발자가 고른 것)는 `archive/HANDOFF_v153이전.md`.

## 1. 지금 상태

| 항목 | 상태 |
|---|---|
| 게임 | 「공허 기생충」 — Phaser 3.80.1 로그라이크. 결과물은 `index.html` 한 파일. 비상업 연습 프로젝트 |
| 공개된 게임 | **v151** — https://claude.ai/artifact/RZmtXTGqQ3PD3PVqK8bLTG (slug `c6eecabb-06ef-4ea9-86f0-7f1e2915759f`, public) |
| 코드 | **v153 (검토 중, 아직 공개 안 함)** = v152(아트: 포자 풀숲 테두리) + v152(생태: 유생 끼임·칠성장어 배고픔·진드기 재생·땅울음 알림·개구리 재생) + v153(2구역 먹이 관계 8개 → 22개, 도감 1/2구역 탭). 설계서 `docs/v153/DESIGN.md` |
| 다음 할 일 | ① v152·v153 검토 마무리 ② v154: 그림 시안 채택분(`dev/proposals/` — 감시자 B · 산호 2차 A · 빛 포자 A · 유생 B · 산호충 A, 생성 스크립트 `tools/v116_sdf/v154_*.py`) + 생태 소리 ③ 옛 보스 조각 `src/scene/bosses/legacy.js` 정리 |
| 역할별 할 일 | 작업 카드 `docs/tasks/` — `python3 tools/tasks.py --owner implementer --status todo`(할 일) · `--owner developer`(결정 대기) |
| 동시 작업 | `docs/WORKING.md` (구현은 한 번에 한 대화) |

## 2. 구조 (자세한 건 `docs/CODEMAP.md`)

```
src/index.template.html   HTML·CSS 틀
src/boot.js               첫 <script>: 오류 보고·감시견·전체 화면·렌더 배율
src/order.txt             이어 붙이는 순서 ('!class' ~ '!end' = class G 몸체)
src/core/ eco/ gfx/ level/  설정 C · 먹이 관계 ECO/ECOW · 텍스처 · 구역 생성 gen
src/scene/                장면 G의 메서드(영역별). monsters/ = 일반 몬스터 AI, bosses/ = 중간·최종 보스
src/sys/                  VPS(소리) · VPPAD(패드) · VPDEX(도감)
src/hooks/                G.prototype 감싸기(소리·끝 화면·패드·도감…) — 순서 중요
assets/<묶음>/<키>.png     그림. 코드에서는 'asset:<묶음>/<키>.png'
tools/                    build.py · dupcheck.py · codemap.py · tasks.py · test/ · v116_sdf/(그림 시안 렌더러)
archive/                  옛 패치(dev/vNNN)·일회성 스크립트·DEVLOG v1~v140·옛 HANDOFF
```

- 몬스터 AI는 `this[m.k + 'AI']` 이름 규칙(낫그늘만 `khaAI2`). 상태값 목록은 CODEMAP 표.
- **메서드 하나 = 한 곳.** 같은 이름이 두 곳에 있으면 빌드가 멈춘다(예전엔 뒤 정의가 앞을 조용히 덮었음).
- 지금 나오는 보스: 중간 보스 `hcr`(포식)·`gdk`(갑각)·`obs`(공허), 최종 `sw`. 옛 보스(em·rw·atl·kzb·rkb·qnb·wdb)는 만들어지지 않는다.

## 3. 작업 방법

1. `src/`를 고친다(문자열 패치 `dev/vNNN/vNNN_patch.py` 방식은 끝냄). 새 메서드는 위에 `// 한 줄 설명`.
2. `python3 tools/build.py` → `index.html`. 버전을 올릴 때는 `python3 tools/build.py --ver v154`(`<title>`과 `window.VP_VER`를 같이 고침).
3. 시험: `tools/test/run.sh` → 방 훑기 + 흐름 p/c/v 통과/실패. 생태까지 보려면 `ECO=1 tools/test/run.sh`. 흐름은 기록 카드 단추 타이밍으로 가끔 한 번 실패 → 다시 돌려 판단.
   - 봇 전체 플레이: `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` · 장면 녹화 예시: `tools/test/scenes/`
   - 기록·스크린샷은 `$OUT`(기본 `/tmp/vp-test`). 시험 페이지 init: `window.__vpZ=1; __vpNoSave=1; __vpNoTitle=1`.
4. `python3 tools/codemap.py`로 코드 지도 갱신(`--check`는 설명 없는 메서드를 알림).
5. 버전 기록 그림은 `docs/vNNN/`, DEVLOG에 절 하나(`[역할]` 표시).

## 4. 공개 · 커밋

- **공개는 머지한 뒤 `main`에서만.** `mcp__claude-artifacts__publish_files` — slug 위 값, `base_version`은 `get_artifact`로 확인한 최신 버전 id, `shared_live:"public"`, `artifact_title`은 현재 제목, `title` "공허 기생충 vNNN", files `[{as:"index.html", path:<dist/index.html 절대 경로>}]` — 공개할 파일은 `python3 tools/build.py --min`으로 만든 `dist/index.html`(줄 앞 공백·주석 줄 제거, 약 1.0MB). 시험은 보통 빌드(`index.html`)로 한다.
- 세션이 정해 준 작업 브랜치에 커밋 → 초안 PR → 개발자가 `main`에 머지. PR은 작게.
- 커밋 메시지 끝 줄은 그 세션의 안내를 따른다.

## 5. 개발자 규칙

- 대화는 한국어로. 작업 중간중간 진행 상황을 알린다.
- 바꾸거나 새로 만들 것은 **먼저 예시 3안(이미지)을 보여 주고 고른 것만 적용**한다.
- 연결된 GitHub·Hugging Face는 적극적으로 쓴다. 그 밖의 도구는 먼저 물어본다.
- 참고 자료(테라리아, 리그 오브 레전드 '공허')는 분위기만 — 디자인·스킬을 그대로 따라 하지 않는다.
- 일반 몬스터 디자인(2026-11-23): 보스는 그대로. 모양(실제 동물 바탕)을 먼저 고르고 색을 공허 분위기에 맞춤. 너무 사실적·징그럽지 않게, 눈은 과하게 키우지 않음, 시안은 실제 게임 바닥 위 + 게임 크기로.
- 생태·몬스터·배경·연출을 바꾸면 `eco-reviewer` 검토, 회귀 시험은 `qa-runner`, 그림 시안은 `sprite-artist`(`.claude/agents/`).

## 6. 새 대화 시작용 문장

```
공허 기생충 게임 작업을 이어서 하자. GitHub tjdwns6958-a11y/void-parasite 저장소의
HANDOFF.md와 docs/CODEMAP.md를 먼저 읽어 줘. 코드는 v153(검토 중)이야. (이어서 할 일)
```
