---
id: ART-R15
title: 최종 보스 방에 생명감
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
- ux-reviewer
priority: P1
status: todo
depends_on: []
where:
- swStart() :2361
- swF 배경
evidence:
- docs/art/r15/props_sheet.png (소품 그림 4안, 추천 D)
- docs/art/r15/props/ (개별 PNG, 1배·2배)
- docs/art/r15/screen_compare.png (화면 주입 시험 전/A/B/C)
- tools/art/gen_r15_props.py
spec:
- 별빛 위에 끊긴 바위 조각, 공허 틈 웅덩이 2~4곳(docs/art/AUDIT_v152.md 5절 기준)
- 가장자리에서 도망치는 작은 생물
acceptance:
- 보스 패턴 가독성이 떨어지지 않는다(텔레그래프 대비 유지)
feedback:
- role: eco-reviewer
  note: B 추천(바위·웅덩이)+C 해파리 알갱이. 바위 밝은 점 절반, 웅덩이 테두리는 이어진 2단계, 별점 3개 이하, 크기·뒤집기로 반복 줄이기
  adopted: 'yes (D안으로 반영)'
- role: art-director
  note: 웅덩이는 아래 오른쪽 버튼에 가려지지 않게 화면 안쪽(x600 안팎)에 두고, 텔레그래프(depth 1.5)보다 아래에 둔다
  adopted: 'yes'
---
