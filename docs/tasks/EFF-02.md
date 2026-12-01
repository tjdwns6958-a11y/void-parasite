---
id: EFF-02
title: 덮어써진 옛 메서드 정의 정리(실행 안 되는 코드 약 4.2만 자)
from_role: art-director
owner_role: implementer
review_roles: []
priority: P1
status: todo
depends_on:
- EFF-01
where:
- 장면 클래스 G 안 36개 메서드의 앞선 정의(docs/CODEMAP.md에서 정의 수 2 이상)
evidence:
- docs/CODEMAP.md
spec:
- 같은 이름의 메서드는 마지막 정의만 실행되므로 앞선 정의를 지운다(옛 정의를 붙잡아 쓰는 코드는 Phaser 루프 prototype.step 말고 없음 — 2026-12-01 확인)
- '앞으로의 패치 규칙: 메서드를 바꿀 때 뒤에 다시 정의하지 말고 그 자리를 고친다(rep). 새 메서드만 추가'
- tools/codemap.py로 정의 수가 모두 1인지 확인
acceptance:
- 정의 수 2 이상인 메서드 0개
- tools/flow.js 계통 3개 · 방 훑기 · 중간 보스 3종 · 최종 보스 촬영 오류 0
- 정리 전후 같은 난수로 찍은 화면이 같다
feedback: []
---
