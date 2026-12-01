# 인수인계 (HANDOFF)

인수인계서는 **역할별로 나뉘어 있다.** 자기 역할의 파일 하나만 읽는다.

| 역할 | 인수인계서 | 받은 일 |
|---|---|---|
| 총괄·구현 | `docs/roles/implementer.md` | `python3 tools/tasks.py --inbox implementer` |
| 아트 디렉터 | `docs/roles/art-director.md` | `python3 tools/tasks.py --inbox art-director` |
| PM | `docs/roles/pm.md` | `python3 tools/tasks.py --inbox pm` |
| 개발자(사람) | 이 표 · `docs/tasks/INDEX.md` | `python3 tools/tasks.py --inbox developer`(결정 대기) |

예전 인수인계서는 `archive/HANDOFF_v153이전.md`.

## 새 대화 시작용 문장 (복사해서 쓰기)

```
공허 기생충 작업을 이어서 하자. 역할은 총괄·구현이야. (이어서 할 일)
```
```
공허 기생충 작업을 이어서 하자. 역할은 아트 디렉터야. (점검할 것)
```
```
공허 기생충 작업을 이어서 하자. 역할은 PM이야. (정리할 것)
```
저장소의 `CLAUDE.md`가 자동으로 읽혀서, 역할에 맞는 인수인계서만 열게 된다.
