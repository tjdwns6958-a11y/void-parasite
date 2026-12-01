---
id: ART-R14
title: 정동 집게왕 결정 기둥
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
priority: P1
status: review
depends_on: []
where:
- gdkP 그림·배치(mbEnter 정동 집게왕)
evidence:
- docs/art/release/cmp_05_gdk.png
spec:
- 흰 광택 낮추고 아래 1/3 보라 그늘(#5a3a9a α .5)
- 크기 .85~1.1 + 뒤집기, 3~5개 중 1~2개 부러진 기둥(높이 50~60%)
- 밑 원판 → 불규칙한 돌무더기 + 결정 조각 3~5개
acceptance:
- 기둥이 떠 보이지 않는다
- 화면에서 가장 밝은 것이 기둥이 아니다
feedback:
- role: eco-reviewer
  note: 하늘색으로 빠져 보라 결정과 따로 놂 → 보라 그늘
  adopted: 'yes'
- role: eco-reviewer
  note: 원판 유지 반대
  adopted: spec
---

시안(mockpatch.js M5)은 톤·그늘만
