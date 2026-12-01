---
id: ART-R11
title: 되돌릴 수 없는 버튼 확인
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P1
status: todo
depends_on: []
where:
- pz() :671
- moltOpen() :867
evidence:
- docs/art/release/cmp_01_pause.png
spec:
- '"처음부터"는 아래로 떼어 작게 + 확인 창'
- '"진화 확정"은 확인 창 또는 길게 누르기'
- '"게임 설명" 민트 → 회색 2차 버튼'
acceptance:
- 한 번 잘못 눌러서는 판이 사라지지 않는다
feedback: []
---

시안 코드: mockpatch.js M1
