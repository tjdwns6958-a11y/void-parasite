---
id: ART-R15
title: 최종 보스 방에 생명감
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
- ux-reviewer
priority: P1
status: done
depends_on: []
where:
- swStart() :2361
- swF 배경
evidence:
- docs/art/r15/props_sheet.png
- docs/art/r15/props/
- docs/art/r15/screen_compare.png
- tools/art/gen_r15_props.py
spec:
- 별빛 위에 끊긴 바위 조각, 공허 틈 웅덩이 2~4곳(docs/art/AUDIT_v152.md 5절 기준)
- 가장자리에서 도망치는 작은 생물
acceptance:
- 보스 패턴 가독성이 떨어지지 않는다(텔레그래프 대비 유지)
feedback:
- role: eco-reviewer
  note: B 추천(바위·웅덩이)+C 해파리 알갱이. 바위 밝은 점 절반, 웅덩이 테두리는 이어진 2단계, 별점 3개 이하, 크기·뒤집기로 반복 줄이기
  adopted: 'yes'
- role: art-director
  note: 웅덩이는 아래 오른쪽 버튼에 가려지지 않게 화면 안쪽(x600 안팎)에 두고, 텔레그래프(depth 1.5)보다 아래에 둔다
  adopted: 'yes'
- role: eco-reviewer
  note: 'v159 보완 필요: 해파리 알갱이 달아남이 yoyo 왕복·맥동 없음, 범위가 벽·공격 버튼·이름 막대와 겹침, 보스 무리 중심만 위협으로 봄, 작은 웅덩이 2개 같음, 바위 알갱이 색이 보라 고리 예고와 비슷'
  adopted: 'yes'
  reason: '위협이 120px 밖일 때만 2.8초 복귀 + scaleY 맥동·움츠렸다 뿜는 추진, 범위 x60~740·y60~300(오른쪽은 y170 위), 무리 알갱이 8개마다 표본, 셋째 웅덩이는 큰 그림 뒤집기, 알갱이 0x8f7ab8 α.6. 텔레그래프 선 미리 반응은 미룸(보스 패턴마다 선 모양이 달라 따로 작업)'
- role: ux-reviewer
  note: 'v159 Design 검토: 보라 고리 예고(도는 고리) 때 웅덩이 테두리 보라 점이 예고 점선과 섞임 → 웅덩이를 회보라(0x8a7ca8)로 눌러 구분. 노랑·빨강 예고는 통과'
  adopted: 'yes'
---

구현: v159 — `artSwRoom`(art_fx.js, swStart에서 부름): D안 그림(assets/art/r15_*) 웅덩이 3·바위 8·해파리 알갱이 4. 그림 `docs/v159/`
