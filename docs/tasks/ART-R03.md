---
id: ART-R03
title: 안내 글 겹침·잘림 없애기
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: todo
depends_on: []
where:
- dtx() :903
- pop() :809
- v134U(사체·먹이 첫 설명)
evidence:
- docs/art/release/now_text_overlap.png
- docs/art/release/now_text_overlap_zoom.png
spec:
- '안내는 한 번에 하나: 새 안내가 오면 앞의 것을 바로 지운다'
- 화면 안쪽 8px 안으로 위치 제한
- 최소 12px + 어두운 판(α .7)
acceptance:
- 사체 안내와 "경험치 +N"이 겹치지 않는다
- 오른쪽 끝에서 잘리지 않는다
feedback: []
---

동작 규칙이라 시안 그림 없음
