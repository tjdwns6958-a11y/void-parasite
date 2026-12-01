---
id: ART-R09
title: 엔딩 선택 화면 연출
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
- ux-reviewer
priority: P1
status: todo
depends_on:
- ART-R02
where:
- ending() :1337
evidence:
- docs/art/release/cmp_06_ending.png
spec:
- HUD 숨김
- '"밖으로" 버튼 축 아래에서 픽셀 지그재그 틈(2~3px, 4~8px마다 꺾임, 잔가지 2~3, 위 #b08cff → 아래 흰 금색)'
- 낮은 번짐(화면 25% 이하, 중심 α .45)
- 버튼 설명 12px
- 고를 때 낮은 "웅" 소리 1.5초(VPS.sfx), "공허에 남는다"면 빛이 닫히는 연출
acceptance:
- 매끈한 곡선·그라데이션 선이 없다(픽셀 해상도)
feedback:
- role: eco-reviewer
  note: 매끈한 곡선 틈이 픽셀과 어긋남, 번짐 과다
  adopted: 'yes'
- role: ux-reviewer
  note: 빛이 어느 버튼을 가리키는지 모호 → 밖으로 쪽
  adopted: 'yes'
---

시안 코드: mockpatch.js M6. 소리·닫히는 연출은 시안에 없음
