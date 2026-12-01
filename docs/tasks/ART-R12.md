---
id: ART-R12
title: 입력 방식별 안내
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P1
status: done
depends_on: []
where:
- pz() 아래 키 안내 줄
- 대시 버튼 "R" 표시
evidence:
- docs/art/release/cmp_01_pause.png
- docs/art/release/now_m16_phone.png
spec:
- 터치면 키보드 안내 숨김, 키보드면 보임, 패드면 패드 표시
acceptance:
- 폰에서 키보드 글자가 보이지 않는다
feedback:
- role: ux-reviewer
  note: 'v157 Design 검토: 터치에서 키보드 글자 없음 확인. 키보드 안내 줄이 처음부터 단추에 붙음 → 오른쪽으로. 패드 일시정지의 START 일시정지 문구는 게임 중 안내와 같게 둠'
  adopted: 'yes'
---

구현: v157 — 마지막 입력 방식 `window.__vpIn`(boot.js 키·포인터, VPPAD 패드)과 `inMode()`. 일시정지 안내·대시 버튼·시작 안내·탈피 알림·진화 나무·스킬 획득·먹이 설명·탈피 확인 창을 키보드/터치/패드별로. 그림 `docs/v157/in_pause_all.png`
