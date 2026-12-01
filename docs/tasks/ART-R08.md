---
id: ART-R08
title: '탈피(진화) 창: 단계 사다리 + 몸 미리보기'
from_role: art-director
owner_role: implementer
review_roles:
- ux-reviewer
- eco-reviewer
priority: P1
status: done
depends_on: []
where:
- moltOpen() :867
- moltRefresh
- moltTap
evidence:
- docs/art/release/cmp_07_molt.png
spec:
- 카드 아래 빈 곳에 1·2·3단계 사다리, 고르면 바뀔 몸 미리보기
- 고른 카드 테두리 2px 강조, 고르기 전 "진화 확정" 비활성
- 닫기와 확정 사이 16px, 높이 44px
- '계통마다 실루엣 차이: 포식 = 턱 +2px, 감각 = 등 결정 돌기, 공허 = 마디 사이 빛 틈'
acceptance:
- 카드를 고르면 그 카드만 강조된다
- 고르지 않으면 확정이 눌리지 않는다
feedback:
- role: eco-reviewer
  note: 미리보기 3개가 색만 다름 → 실루엣 차이
  adopted: later
  reason: 새 그림 필요, 시안 범위 밖
- role: ux-reviewer
  note: 선택 표시·확정 비활성·버튼 간격
  adopted: spec
- role: ux-reviewer
  note: 'v157 Design 검토: 꺼진 확정이 닫기와 같은 단색 버튼으로 읽힘 → 테두리만 있는 버튼. 대비 4.71 이상·버튼 44px 통과'
  adopted: 'yes'
- role: eco-reviewer
  note: 'v157: 실제 피부로 실루엣 차이 해소(포식 턱·갑각 등 결정 충족), 공허 마디 사이 빛 틈은 later. 다른 계통을 쌓으면 특징이 묻힘 → 문구를 바뀌는 부위로, 고른 카드 몸만 흔들림'
  adopted: 'yes'
  reason: 문구 표 MPART·흔들림 반영. 공허 빛 틈 그림은 게임 속 피부와 함께 sprite-artist 시안 뒤
---

시안 코드: mockpatch.js M7

구현: v157 — 카드 아래 단계 사다리·실제 피부 몸 미리보기(moltLadder)·바뀌는 부위 문구(MPART)·확정 비활성·버튼 44px/간격 16px. 그림 `docs/v157/`
