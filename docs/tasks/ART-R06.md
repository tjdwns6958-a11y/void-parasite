---
id: ART-R06
title: 터치 영역 높이 40px 이상 · 안전 영역
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: todo
depends_on: []
where:
- ttlOpen
- setOpen
- bsOpen
evidence:
- docs/art/release/now_m01_title.png
- docs/art/release/now_m03_settings.png
- docs/art/release/now_m06_intro1.png
- docs/art/release/now_m16_phone.png
spec:
- 제목 아래 버튼(약 92×28), 설정 −/+(28×28), 켬/끔(높이 26), 소개 "건너뛰기"(74×20)를 높이 40px 이상
- 19.5:9 폰에서 가장자리 UI를 안전 영역만큼 안쪽으로
acceptance:
- 각 버튼의 누르는 범위가 40px 이상
feedback:
- role: ux-reviewer
  note: HUD 일시정지 버튼이 약 14px
  adopted: 'no'
  reason: '사실과 다름: 누르는 범위 반지름 20px(지름 40px)'
---
