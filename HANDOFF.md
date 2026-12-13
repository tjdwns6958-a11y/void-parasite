# 인수인계 (HANDOFF)

인수인계서는 **역할별로 나뉘어 있다.** 자기 역할의 문서만 읽는다(토큰 절약). 반복 절차(시작·마무리·잠금·카드·빌드·머지·에이전트·정리·아트)는 `.claude/skills/vp-*` 스킬로 나뉘어 필요할 때만 읽힌다(2026-12-13). 각 역할은 대화를 마치기 전에 자기 문서의 '지금 상태'를 갱신한다.

| 역할 | 읽을 문서 (순서대로) | 받은 일 |
|---|---|---|
| 총괄·구현 | `docs/roles/implementer.md` (절차는 `.claude/skills/vp-*` 스킬, 쓸 때만) | `python3 tools/tasks.py --inbox implementer` |
| 아트 디렉터 `[아트팀]` | `docs/art/RULES_ART.md` → `docs/art/HANDOFF_ART.md` | `python3 tools/tasks.py --inbox art-director` |
| PM | `docs/roles/pm.md` | `python3 tools/tasks.py --inbox pm` |
| 개발자(사람) | 이 표 · `docs/tasks/INDEX.md` | `python3 tools/tasks.py --inbox developer`(결정 대기) |

역할별 모델·생각 깊이·장소는 `docs/ROLE_MODELS.md`. 예전 인수인계서는 `archive/HANDOFF_v153이전.md`.

## 새 대화 시작용 문장 (복사해서 쓰기)

새 대화는 클라우드 환경 **`void-parasite`**로 연다(기본 환경에서는 플러그인이 불러와지지 않음). 대화가 길어지면(카드·PR 하나 끝 / 약 30턴 / 자동 요약) `CLAUDE.md` '대화 마무리' 순서대로 마치고 아래 문장으로 새 대화를 연다. 저장소의 `CLAUDE.md`가 자동으로 읽혀서, 역할에 맞는 문서만 열게 된다.

```
공허 기생충 작업을 이어서 하자. 역할은 총괄·구현이야. (이어서 할 일 — 예: 남은 카드를 이어서, 검토·시험·머지까지 직접)
```
```
공허 기생충 작업을 이어서 하자. 역할은 아트 디렉터야. (만들 것·점검할 것)
```
```
공허 기생충 작업을 이어서 하자. 역할은 PM이야. (정리할 것)
```
