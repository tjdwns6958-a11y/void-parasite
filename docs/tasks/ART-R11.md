---
id: ART-R11
title: 되돌릴 수 없는 버튼 확인
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
priority: P1
status: done
depends_on: []
where:
- pz() :671
- moltOpen() :867
evidence:
- docs/art/release/cmp_01_pause.png
spec:
- '"처음부터"는 아래로 떼어 작게 + 확인 창'
- '"진화 확정"은 확인 창 또는 길게 누르기'
- '"게임 설명" 민트 → 회색 2차 버튼'
acceptance:
- 한 번 잘못 눌러서는 판이 사라지지 않는다
feedback:
- role: ux-reviewer
  note: '"다시 고르기" 터치가 아래 탈피 창까지 전해질 수 있음'
  adopted: 'yes'
  reason: '재현되지 않았지만 askT로 닫힌 직후 0.2초 터치 막음'
- role: ux-reviewer
  note: '"처음부터"가 지도 범례에 붙어 범례처럼 읽힘 → 왼쪽 아래 구석, 장미색 글·1px 테두리'
  adopted: 'yes'
- role: ux-reviewer
  note: '파괴 단추와 안전 단추가 같은 회색 → 위험 스타일(#3a1a26/#ff9fb2)'
  adopted: 'yes'
- role: ux-reviewer
  note: '키 안내·Esc는 확인 창만 닫기·0.25초 연타 막기 · 막 α .8 · 질문에 노드 이름'
  adopted: 'yes'
---

시안 코드: mockpatch.js M1

구현: v155 — 공용 확인 창 askBox(Enter=예·Esc=아니오, 0.25초 연타 무시), 일시정지 처음부터·탈피 진화 확정에 사용, 게임 설명은 회색 2차 단추. 패드 B는 확인 창만 닫음. 전후 그림 docs/v155/
