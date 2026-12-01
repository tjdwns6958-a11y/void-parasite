---
id: ART-R06
title: 터치 영역 높이 40px 이상 · 안전 영역
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: done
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
  note: 'HUD 일시정지 버튼이 약 14px'
  adopted: 'no'
  reason: '사실과 다름: 누르는 범위 반지름 20px(지름 40px)'
- role: ux-reviewer
  note: '설정 창이 화면을 거의 다 채움(여백 6px) · 닫기와 첫 줄 "+" 누르는 범위 4px 겹침 · 슬라이더와 −/+ 겹침'
  adopted: 'yes'
- role: ux-reviewer
  note: '좌우 안전 영역 CSS 여백이 FIT 배율을 1.05→0.94로 낮춰 12px·40px 기준을 깨뜨림'
  adopted: 'yes'
  reason: 'CSS 좌우 여백은 되돌림'
- role: implementer
  note: '19.5:9 안전 영역은 화면 전체를 줄이지 않고 가장자리 HUD만 안쪽으로 옮겨야 해 이번 범위에서 뺌'
  adopted: 'later'
  reason: 'HUD 배치 작업이 따로 필요'
---

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — tapPad(), 설정 창 40px 줄 간격·닫기 ✕ 오른쪽 위, 제목·전체 화면·설정 버튼 40px, 설명서 아이콘 칸 높이 40. 전후 그림 docs/v154/
