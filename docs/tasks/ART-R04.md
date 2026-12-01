---
id: ART-R04
title: 구역 소개 배너를 가운데 → 위쪽 띠로
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
- eco-reviewer
priority: P0
status: todo
depends_on: []
where:
- nextZone() :937
evidence:
- docs/art/release/cmp_08_zonebanner.png
spec:
- 제목 18px, 본문 12px 가운데 정렬, 검정 60% 띠
- 생태 관찰 줄 아래(y≈140~166), 2.5초 이하
- 배너가 떠 있는 동안 생태 관찰 줄 숨김
acceptance:
- 2구역 진입 때 플레이어(화면 가운데)가 가려지지 않는다
feedback:
- role: ux-reviewer
  note: 관찰 줄과 겹침, 본문 왼쪽 정렬, 띠 필요
  adopted: 'yes'
- role: eco-reviewer
  note: 관찰 줄과 겹침 → 아래로, 2.5초 이하
  adopted: 'yes'
---
