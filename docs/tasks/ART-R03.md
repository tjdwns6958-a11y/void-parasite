---
id: ART-R03
title: 안내 글 겹침·잘림 없애기
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: done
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
feedback:
- role: ux-reviewer
  note: '안내 판이 오른쪽 "공격" 버튼을 덮음'
  adopted: 'yes'
- role: eco-reviewer
  note: '설명 글이 터치 버튼을 덮음 · 대상(진드기)이 걸어가도 글이 제자리에 남음'
  adopted: 'yes'
- role: ux-reviewer
  note: '화면 위쪽 붐빔: 몬스터 "Lv" 표시가 HUD "포식 0/20"과 겹침'
  adopted: 'later'
  reason: 'R03(설명 글) 범위 밖, 몬스터 레벨 표시 위치는 별도 카드로'
- role: implementer
  note: '떠오르는 글끼리 겹치는 경우도 flPlace로 위로 비켜 놓음. 남은 겹침은 몬스터 위 "!" 경계 표시뿐(대상에 붙은 표시라 둠)'
  adopted: 'spec'
---

동작 규칙이라 시안 그림 없음

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — wTip·wTipX·flBusy·flPlace(src/scene/floor.js), 사용처 v134U·v139U·dtx·pop·경험치 글·레벨 업. 전후 그림 docs/v154/
