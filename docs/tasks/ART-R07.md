---
id: ART-R07
title: 게임 오버 화면 새로
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
- eco-reviewer
priority: P1
status: done
depends_on:
- ART-R02
where:
- end() :3074
evidence:
- docs/art/release/cmp_02_gameover.png
spec:
- 기록 칸 5개(이름표 11px 밝게, 값 16px)
- '"다음엔" 팁 패널 12px'
- 다시 시작 / 제목으로(간격 24px 이상, 2차 버튼 테두리)
- 채도 뺀 쓰러진 몸(꼬리 2마디 15~25° 꺾임, 마디 1~2px 벌림) + 공허 입자 6~10 + 균사 실 2~3 + "균사가 몸을 분해하기 시작한다"
acceptance:
- 제목으로 버튼이 제목 화면으로 간다
- 기존 팁 문구가 그대로 나온다
feedback:
- role: eco-reviewer
  note: 쓰러진 몸이 아이콘처럼 보임 → 채도·꺾임·입자·균사
  adopted: 'yes'
- role: eco-reviewer
  note: 쓰러뜨린 몬스터 실루엣을 화면 끝에
  adopted: later
- role: ux-reviewer
  note: 이름표 대비·팁 줄바꿈·버튼 간격
  adopted: 'yes'
- role: eco-reviewer
  note: 'tint는 채도를 못 뺌 → 흑백 필터 · 균사 실이 아래로 곧게 → 옆으로 퍼짐+가지+끝 점 · 바닥 얼룩 · 꺾임 키우기 · 입자 자리 다시 뽑기'
  adopted: 'yes'
- role: ux-reviewer
  note: '통과. "제목으로" 테두리 2px가 포커스처럼 보임 → 1px #5a4a80 · Enter = 다시 시작'
  adopted: 'yes'
- role: implementer
  note: '시안의 매끈한 원형 빛(그라데이션)은 빼고 픽셀 입자·균사만 씀(DEC-02 픽셀 해상도 원칙 미리 따름). 이름표는 최소 글자 규칙(R05)대로 12px'
  adopted: 'spec'
---

시안 코드: docs/art/release/mockpatch.js M2

구현: v155 — end() 다시 짬: 쓰러진 몸(지금 몸 그림·흑백·꼬리 꺾임)·바닥 얼룩·균사 실·공허 입자, 기록 칸, 다음엔 팁 판, 다시 시작/제목으로. 전후 그림 docs/v155/
