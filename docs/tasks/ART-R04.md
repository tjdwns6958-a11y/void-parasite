---
id: ART-R04
title: 구역 소개 배너를 가운데 → 위쪽 띠로
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
- eco-reviewer
priority: P0
status: done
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
  note: '관찰 줄과 겹침, 본문 왼쪽 정렬, 띠 필요'
  adopted: 'yes'
- role: eco-reviewer
  note: '관찰 줄과 겹침 → 아래로, 2.5초 이하'
  adopted: 'yes'
- role: eco-reviewer
  note: '배너 동안 미룬 관찰이 한꺼번에 떠서 서로 지움 → 배너 동안은 ecoSeen에 기록하지 않기 · 띠 폭을 글 폭에 맞추기'
  adopted: 'yes'
- role: ux-reviewer
  note: '통과(띠 y102~173, 플레이어 안 가림). 본문이 산호 위에서 흐림 → 띠 α .72 · 본문 #d9cff0'
  adopted: 'yes'
- role: implementer
  note: 'spec의 y140~166이면 두 줄 본문이 가운데 플레이어(y≈180)를 가려 y102~173으로 올림. 배너 동안 관찰 줄은 숨기므로 겹치지 않음'
  adopted: 'spec'
---

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — nextZone 배너 띠 + znT 동안 관찰 미룸(ecoNote·dtx). 전후 그림 docs/v154/
