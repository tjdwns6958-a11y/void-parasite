# 코드 지도 — 장면 — 화면·HUD·엔딩

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

### `src/scene/ui_help.js` — G 메서드 12개

- `bsOpen(st)` — v60: 계통 기초 슬라이드 2장 (처음 시작할 때 · 일시정지 → 게임 설명) — 넘기기 / 화살표 / 아래 단추
- `bsClose()` — 시작 설명서 닫기(처음 본 뒤 vp_seen 저장은 훅) [훅: shake_setting]
- `bsGo(d)` — 설명서 쪽 넘기기
- `bsTap(x, y)` — 설명서 터치 시작 위치 기억
- `bsUp(P)` — 설명서 밀기(스와이프) 처리
- `bsDraw()` — 설명서 쪽 그리기
- `helpOpen()` — v60: 일시정지 → 게임 설명 (진화 나무 / 포식·갑각·공허 기초)
- `codeOpen()` — v78: 코드 (임시 · 일시정지 → 코드) — 계통 단계·레벨을 고르고 보스를 누르면 바로 그 보스와 싸운다
- `codeClose()` — 코드(보스 바로 플레이) 창 닫기
- `codeGo(b)` — 코드 플레이 시작(장면 다시 시작)
- `codeRun(q)` — 코드 플레이: 계통·레벨 맞추고 보스 방으로
- `helpClose()` — 도움말 창 닫기

### `src/scene/ui_ending.js` — G 메서드 15개

- `dimOpen(sub)` — 금이 번지고 → 세로로 찢어진 틈이 열리며 → 바깥의 빛·별이 쏟아지고 → 부서진 공허 조각이 빨려 든다
- `fsBtn(x, y, dp)` — 전체 화면 버튼
- `fsMsg(b)` — 전체 화면을 못 쓸 때 안내
- `lqInfo(k)` — v42: 계통 퀘스트 창 (에너지 막대 밑) · 경험치 막대 (화면 맨 밑)
- `lqCol(q)` — 퀘스트 알약 색
- `lqIcon(g, k, x, y, s, col, al)` — 계통 아이콘 그리기
- `lqFocus(Q)` — v43: 퀘스트 창 = 알리미(Q2) 고정 + 세 계통 펼치기/접기 · 경험치 막대 연하게
- `lqMsg(q)` — 퀘스트 상태 설명 문장
- `lqTitle(q)` — 퀘스트 제목
- `lqTx(id, x, y, s, o)` — 글자 재사용 시 색·크기·굵기도 갱신 (v42 lqTx는 처음 만들 때만 스타일을 정함)
- `lqToggle()` — 퀘스트 창 펼치기/접기
- `lqTap(x, y)` — 접힘: 단추 누르면 펼침 · 펼침: 창 아무 데나 누르면 접힘
- `lqPill(q)` — 퀘스트 알약 글자
- `lqDraw()` — 계통 퀘스트 창(HUD) 그리기
- `bsNames()` — v121: 첫 설명 페이지 — 몬스터 그림에 이름표 (PC는 마우스를 올리면, 폰은 누르면)

### `src/scene/ui_title.js` — G 메서드 11개

- `ttlOpen()` — v143 제목 화면 · 설정 · 기록
- `ttlClose()` — 제목 화면 닫기
- `inMode()` — 마지막으로 쓴 입력 방식: 'kb' · 'touch' · 'pad' (boot.js·VPPAD가 window.__vpIn에 기록)
- `tapPad(o, h = 40, w = 0)` — 버튼 모양은 그대로 두고 누르는 범위만 최소 h×w px로 넓힘(터치 40px 기준)
- `askBox(dep, q, sub, yes, no, onYes, onNo, yesPri)` — yesPri: 1 = 실행 단추가 주 단추(보라), 0 = 실행이 위험한 쪽(어두운 장미색). 닫힌 직후 0.2초는 askT로 아래 창의 터치를 막음
- `setOpen()` — 설정 창
- `setClose()` — 설정 창 닫기
- `recList()` — 기록 목록
- `setBtn(x, y, dp)` — 설정 버튼
- `diffAsk(done)` — v151: 처음 한 번 난이도 고르기
- `pz()` — 일시정지 켜기/끄기(창)

### `src/scene/hud.js` — G 메서드 7개

- `hud()` — HUD 그리기(체력·에너지·재료·레벨)
- `hud_bars(ctx)` — HUD 그리기 — bars(hud에서 나눔)
- `hud_joy(ctx)` — HUD 그리기 — joy(hud에서 나눔)
- `hud_molt(ctx)` — HUD 그리기 — molt(hud에서 나눔)
- `hud_map(ctx)` — HUD 그리기 — map(hud에서 나눔)
- `hud_foes(ctx)` — HUD 그리기 — foes(hud에서 나눔)
- `hud_lin(ctx)` — HUD 그리기 — lin(hud에서 나눔)

### `src/scene/dex_screen.js` — G 메서드 1개

- `dexOpen()` — 생태 도감(v153): 1구역 / 2구역 탭

### `src/scene/ending.js` — G 메서드 4개

- `ending(sub, pt)` — 엔딩(최종 보스 처치 후 선택·연출) [훅: sound_link, hitstop_end]
- `endRift(bx, A)` — 엔딩 선택: '밖으로' 단추 축 아래로 내려가는 픽셀 지그재그 틈 + 바닥의 낮은 계단식 번짐(ART-R09). 틈·번짐 묶음(컨테이너) 반환
- `recEp()` — v38: 엔딩 B — 진화 기록 카드
- `recCard(title, body)` — 진화 기록 카드(별명·탈피 순서·보스 기록·지난 기록) [훅: easy_mode]
