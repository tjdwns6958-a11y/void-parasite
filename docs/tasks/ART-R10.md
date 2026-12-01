---
id: ART-R10
title: '출구 색: 분홍빨강 → 금색 (빨강은 피해·피에만)'
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
- ux-reviewer
priority: P1
status: review
depends_on: []
where:
- 출구 portal/wglow index.html:582
- pz() 지도 범례 0xe0457b
- 미니맵 출구 칸
evidence:
- docs/art/release/cmp_03_exit.png
spec:
- '금색 고리 #ffd27a + 어두운 보라 테 #2a1840 + 번짐 α .25·지름 80'
- '가운데 #ffe7b0 0.9초 숨쉬기(밝기 ±15%)'
- '"중앙에 1초 머물기" 12px + 그림자'
- 머무는 동안 고리가 차오르는 진행 표시
- 범례·미니맵 출구 칸도 같은 금색
acceptance:
- 출구·범례·미니맵 세 곳 색이 같다
- 물기 붉은 원(피)은 그대로
feedback:
- role: eco-reviewer
  note: 번짐이 넓고 진해 공허 분위기를 깸
  adopted: 'yes'
- role: eco-reviewer
  note: 범례·미니맵도 함께
  adopted: spec
- role: ux-reviewer
  note: 안내 글 약함, 진행 표시
  adopted: spec
---

portal 그림 자체가 빨강이라 tint로는 안 바뀜 → 새로 그릴 것. 시안: mockpatch.js M3
