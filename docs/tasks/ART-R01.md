---
id: ART-R01
title: 일시정지의 개발용 "⌨ 코드" 버튼 숨기기
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: done
depends_on: []
where:
- pz() index.html:671 (b4, codeOpen)
evidence:
- docs/art/release/cmp_01_pause.png
spec:
- '출시본에서 b4 버튼을 만들지 않는다. 개발 플래그(예: window.__vpDev)일 때만 보인다'
acceptance:
- 일반 실행 일시정지 화면에 "코드" 글자가 없다
- __vpDev=1이면 보인다
feedback:
- role: ux-reviewer
  note: '통과: 일반 일시정지에 "코드" 없음, __vpDev=1이면 보임'
  adopted: 'yes'
---

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — pz() b4를 window.__vpDev일 때만. 전후 그림 docs/v154/
