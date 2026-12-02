# 작업 카드 목록 (자동 생성 — 손으로 고치지 말 것: `python3 tools/tasks.py --index`)

| id | 우선 | 상태 | 맡는 역할 | 검토 역할 | 먼저 | 제목 |
|---|---|---|---|---|---|---|
| DEC-01 | P0 | needs-decision | developer | - | - | 공개 게임을 v152로 다시 배포할지 |
| DEC-02 | P0 | needs-decision | developer | - | - | eco-reviewer 기준표에 2개 추가할지 |
| DEC-03 | P0 | needs-decision | developer | - | - | 대표 그림(R16) 만드는 방식 |
| ART-R16 | P1 | todo | implementer | eco-reviewer,ux-reviewer | DEC-03 | 제목 화면 대표 그림(키 아트) |
| PM-07 | P1 | todo | art-director | - | - | [아트팀 문서] HANDOFF_ART·PIPELINE 필수/참고 나누기 · 낡은 내용 고치기 |
| PM-08 | P1 | todo | pm | - | - | 저장소 정리 2차: README 다시 쓰기 · 안 쓰는 설계 그림 이동 · 카드 마감 · DEVLOG 낡은 목록 · 브랜치 정리 |
| ART-R17 | P2 | todo | implementer | eco-reviewer | - | 독 늪·광맥 청록 채도 −20% |
| ART-R18 | P2 | todo | implementer | ux-reviewer | - | 4:3 화면의 위아래 검은 띠 |
| ART-R19 | P2 | todo | implementer | ux-reviewer | - | 공격 버튼이 몬스터 위에 겹침 |
| ART-R20 | P2 | todo | implementer | eco-reviewer | - | 생태 관찰 줄 상시 표시 줄이기 |
| ART-R21 | P2 | todo | implementer | eco-reviewer,ux-reviewer | - | 기록 빈 상태 · 생태 성과 |
| ART-R22 | P2 | todo | implementer | ux-reviewer | - | 설정 접근성 옵션 |
| ART-R10 | P1 | review | implementer | eco-reviewer,ux-reviewer | - | 출구 색: 분홍빨강 → 금색 (빨강은 피해·피에만) |
| ART-R13 | P1 | review | implementer | eco-reviewer | - | 공허 산호 반복 줄이기 |
| ART-R14 | P1 | review | implementer | eco-reviewer | - | 정동 집게왕 결정 기둥 |
| IMP-01 | P1 | review | implementer | ux-reviewer | - | 게임을 오래 켜면 폰이 뜨거워짐 — 발열 줄이기 |
| ART-000 | P0 | done | implementer | eco-reviewer,ux-reviewer | - | v152 포자 풀숲 테두리 (구현 완료) |
| ART-R01 | P0 | done | implementer | ux-reviewer | - | 일시정지의 개발용 "⌨ 코드" 버튼 숨기기 |
| ART-R02 | P0 | done | implementer | ux-reviewer | - | 오버레이 화면 뒤 HUD·안내 글 비침 막기 |
| ART-R03 | P0 | done | implementer | ux-reviewer | - | 안내 글 겹침·잘림 없애기 |
| ART-R04 | P0 | done | implementer | ux-reviewer,eco-reviewer | - | 구역 소개 배너를 가운데 → 위쪽 띠로 |
| ART-R05 | P0 | done | implementer | ux-reviewer | - | 최소 글자 12px · 대비 4.5:1 |
| ART-R06 | P0 | done | implementer | ux-reviewer | - | 터치 영역 높이 40px 이상 · 안전 영역 |
| PM-01 | P0 | done | pm | - | - | 문서 정리 1단계: CLAUDE.md 약 2.8KB · implementer 필수/참고 분리 · 낡은 내용·중복 정리 |
| PM-02 | P0 | done | pm | - | - | 대화 마무리 규칙을 CLAUDE.md에(3줄) |
| ART-R07 | P1 | done | implementer | ux-reviewer,eco-reviewer | ART-R02 | 게임 오버 화면 새로 |
| ART-R08 | P1 | done | implementer | ux-reviewer,eco-reviewer | - | 탈피(진화) 창: 단계 사다리 + 몸 미리보기 |
| ART-R09 | P1 | done | implementer | eco-reviewer,ux-reviewer | ART-R02 | 엔딩 선택 화면 연출 |
| ART-R11 | P1 | done | implementer | ux-reviewer | - | 되돌릴 수 없는 버튼 확인 |
| ART-R12 | P1 | done | implementer | ux-reviewer | - | 입력 방식별 안내 |
| ART-R15 | P1 | done | implementer | eco-reviewer,ux-reviewer | - | 최종 보스 방에 생명감 |
| PM-03 | P1 | done | pm | - | - | tools/astdiff.py: 메서드 이름별 본문이 그대로인지 비교(옮기기만 한 PR 검증용) |
| PM-04 | P1 | done | pm | - | - | 실행되지 않는 옛 보스 코드 지우기(legacy.js 696줄 + 분기) |
| PM-05 | P2 | done | pm | - | PM-03 | 큰 파일 나누기(옮기기만, 본문 그대로) |
| PM-06 | P2 | done | pm | - | PM-05 | 거대 메서드를 상태별로 나누기 |
