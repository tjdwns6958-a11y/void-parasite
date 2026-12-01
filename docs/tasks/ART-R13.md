---
id: ART-R13
title: 공허 산호 반복 줄이기
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
priority: P1
status: review
depends_on: []
where:
- corMk() :955
- 방 생성의 coral 배치
evidence:
- docs/art/release/cmp_04_coral.png
spec:
- 칸마다 해시로 크기 .72~1.22, 기울기 ±8°, 위치 ±5px, 색 흔들기 + 밑동 흙 얼룩(가로 12~16, α .5)
- 2~4개씩 무리 배치(25% 칸 비움, x ±12 y ±8)
- 한쪽 가지를 30~50% 잘라낸 비대칭 변형 그림
acceptance:
- 세로 울타리처럼 보이지 않는다
- 충돌 범위가 그림보다 크지 않다
feedback:
- role: eco-reviewer
  note: 흔들기만으로는 울타리가 남음 → 무리 배치·변형 그림
  adopted: spec
---

시안(mockpatch.js M4)은 흔들기·흙만
