---
id: ART-R02
title: 오버레이 화면 뒤 HUD·안내 글 비침 막기
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P0
status: done
depends_on: []
where:
- pz() :671
- end() :3074
- ending() :1337
- hudVis() :1386
evidence:
- docs/art/release/cmp_01_pause.png
- docs/art/release/cmp_02_gameover.png
- docs/art/release/cmp_06_ending.png
spec:
- 일시정지·게임 오버·엔딩의 막 α .97
- 이 화면들이 열리면 hudVis(false), 닫히면 hudVis(true)
acceptance:
- 세 화면 촬영에서 HUD·생태 관찰 줄이 보이지 않는다
feedback:
- role: eco-reviewer
  note: '게임 오버 몸 뒤로 이전 글이 비침(기준 D)'
  adopted: 'yes'
- role: ux-reviewer
  note: '통과: 세 화면 모두 HUD·관찰 줄·터치 버튼이 비치지 않음'
  adopted: 'yes'
- role: eco-reviewer
  note: '막 α .97 생태 관점 문제없음'
  adopted: 'yes'
---

구현: v154 (브랜치 ccr-b45501a2-ispgx0) — pz·end·ending 막 α .97 + hudVis(false/true). 전후 그림 docs/v154/
