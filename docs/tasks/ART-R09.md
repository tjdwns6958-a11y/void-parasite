---
id: ART-R09
title: 엔딩 선택 화면 연출
from_role: art-director
owner_role: implementer
review_roles:
- eco-reviewer
- ux-reviewer
priority: P1
status: done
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
- role: eco-reviewer
  note: 'v158: 틈이 가운데 빛 한 점과 따로 놀아 광원이 둘 → 점선 실로 잇고 밖으로 고르면 점이 틈으로 끌려감. 번짐이 갈색 언덕 → 보라→흰금 3단·부풀림 1.6/2.2. 흰 화면 정점에서 카드로 끊김 → 1.5초·카드 위 0.25초 걷힘. 번짐이 자막과 겹침 → 폭 150'
  adopted: 'yes'
- role: ux-reviewer
  note: 'v158 Design 검토: 고른 뒤 1.5초 동안 두 단추가 그대로 → 고르지 않은 쪽 α .3. 점선 실이 단추 설명을 가로지름 → 설명 아래로 꺾음. 기록 카드 설명이 두 줄로 넘쳐 초상 칸과 겹침(이전부터) → 줄바꿈 폭 720'
  adopted: 'yes'
---

시안 코드: mockpatch.js M6. 소리·닫히는 연출은 시안에 없음

구현: v158 — 실제 엔딩(최종 보스 뒤 '빛 한 점' 장면) 위에 맞춤. `endRift` 픽셀 지그재그 틈·계단식 번짐·빛 한 점에서 이어지는 점선 실, 고르면 `endv`/`endo` 소리와 닫힘/빛 기둥 연출 1.5초 뒤 기록 카드. 그림 `docs/v158/`
