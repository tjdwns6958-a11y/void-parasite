---
id: ART-R08
title: '탈피(진화) 창: 단계 사다리 + 몸 미리보기'
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
- eco-reviewer
priority: P1
status: todo
depends_on: []
where:
- moltOpen() :867
- moltRefresh
- moltTap
evidence:
- docs/art/release/cmp_07_molt.png
spec:
- 카드 아래 빈 곳에 1·2·3단계 사다리, 고르면 바뀔 몸 미리보기
- 고른 카드 테두리 2px 강조, 고르기 전 "진화 확정" 비활성
- 닫기와 확정 사이 16px, 높이 44px
- '계통마다 실루엣 차이: 포식 = 턱 +2px, 감각 = 등 결정 돌기, 공허 = 마디 사이 빛 틈'
acceptance:
- 카드를 고르면 그 카드만 강조된다
- 고르지 않으면 확정이 눌리지 않는다
feedback:
- role: eco-reviewer
  note: 미리보기 3개가 색만 다름 → 실루엣 차이
  adopted: later
  reason: 새 그림 필요, 시안 범위 밖
- role: ux-reviewer
  note: 선택 표시·확정 비활성·버튼 간격
  adopted: spec
---

시안 코드: mockpatch.js M7
