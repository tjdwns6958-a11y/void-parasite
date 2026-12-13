---
name: vp-wrapup
description: 공허 기생충 대화를 마칠 때(카드·PR 끝, 약 30턴, 자동 요약) — 상태 갱신·PR 순서
---

# 대화 마무리

## 언제 (하나라도 해당하면)
카드·PR 하나 끝 / 사용자 메시지 약 30턴(2026-12-02 PM 확정) / 앞부분 자동 요약 / 큰 파일·스크린샷을 많이 읽음.

## 순서
1. 역할 문서 '지금 상태' 갱신(덮어쓰기 — 지난 기록은 DEVLOG에). 구현 `docs/roles/implementer.md` 1절 · PM `docs/roles/pm.md` · 아트팀 `docs/art/HANDOFF_ART.md`(한 일·다음 할 일).
2. 작업 카드 `status`·`feedback` 갱신 → `python3 tools/tasks.py --check` · `--index` (`vp-cards`).
3. `src/` 잠금 줄 지우기(`vp-src-lock`, 잠근 경우만).
4. 위 변경을 **같은 PR**에 넣어 커밋·PR·머지(`vp-merge-release`).
5. 새 대화 시작 문장(`HANDOFF.md`) 안내.

DEVLOG 절 제목에는 역할 표시(`[구현]`·`[아트팀]`·`[PM]`).
