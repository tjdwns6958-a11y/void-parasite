---
id: ART-R05
title: 최소 글자 12px · 대비 4.5:1
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: done
depends_on: []
where:
- 'ST 정의(v146: 10px 미만 → 10px)'
- 탈피 카드, 범례, 설정 아래 정보 글, 경험치 줄
evidence:
- docs/art/release/now_m11_molt.png
- docs/art/release/now_m03_settings.png
- docs/art/release/now_m15_end1.png
spec:
- ST()의 최소를 12px로(본문 13~14px)
- 흐린 회색 글은 배경 대비 4.5:1 이상
acceptance:
- 9~10px 글자가 남지 않는다
- 레이아웃이 넘치지 않는다(탈피 카드·범례 줄바꿈 확인)
feedback:
- role: ux-reviewer
  note: '화면엔 9~10px 없음. 코드의 10~11px 지정이 남아 실제와 다름 → 12px로 맞추기'
  adopted: 'yes'
---

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — ST 최소 12px, 12px 미만 지정 정리, 흐린 글 #a39bbd/#958cb2. 전후 그림 docs/v154/
