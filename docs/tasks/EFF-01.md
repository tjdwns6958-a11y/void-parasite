---
id: EFF-01
title: 그림 데이터(base64)를 index.html 밖으로 — 개발용 소스와 배포용 한 파일 분리
from_role: art-director
owner_role: implementer
review_roles: []
priority: P0
status: todo
depends_on: []
where:
- 'index.html 1~514줄(클래스 G 앞): V116I·V120I… 등 base64 그림 약 32만 자'
- 파일 끝 이미지 decode 목록(__v116Im… → __vpBoot)
evidence:
- docs/CODEMAP.md
spec:
- base64 그림을 assets/img/<이름>.png 파일로 꺼낸다(이름 = 기존 키)
- 개발용 소스 src/game.html(그림 없이, 그림 자리는 파일 목록만)과 빌드 스크립트 tools/build.py를 둔다. build.py가 그림을 base64로 다시 넣어 배포용 index.html 한 파일을 만든다
- 배포용 index.html은 지금처럼 한 파일 그대로(아티팩트 배포 방식 유지)
- 패치 스크립트(rep)는 앞으로 src/game.html을 고치고, 커밋 전에 build.py를 돌린다
- CLAUDE.md·docs/STATE.md·tools/README.md의 경로 안내를 고친다
acceptance:
- build.py로 만든 index.html이 지금 index.html과 실행 결과가 같다(tools/flow.js 계통 3개, 방 훑기 오류 0)
- src/game.html에 base64가 없고 가장 긴 줄이 2만 자 이하
- 개발자가 확인
feedback: []
---
