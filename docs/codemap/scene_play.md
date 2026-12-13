# 코드 지도 — 장면 — 핵심·플레이어·진화

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

### `src/scene/core.js` — G 메서드 23개

- `constructor()` — 장면 키 'G'
- `create()` — 장면 시작: 지난 판의 객체 정리, 구역 생성, 텍스처·입력·HUD 준비, 저장 이어하기 [훅: shake_setting, loading_fade]
- `create_reset(cx)` — 씬 생성 — reset(create에서 나눔)
- `create_fields(cx)` — 씬 생성 — fields(create에서 나눔)
- `create_keys(cx)` — 씬 생성 — keys(create에서 나눔)
- `create_stats(cx)` — 씬 생성 — stats(create에서 나눔)
- `create_world(cx)` — 씬 생성 — world(create에서 나눔)
- `create_ui(cx)` — 씬 생성 — ui(create에서 나눔)
- `create_input(cx)` — 씬 생성 — input(create에서 나눔)
- `enter(a)` — 방 들어가기: 현재 방 교체, 장애물·먹이·몬스터·장식 다시 그리기 [훅: sound_link, eco_dex_hook]
- `enter_reset(a, cx)` — 방 입장 — reset(enter에서 나눔)
- `enter_clear(a, cx)` — 방 입장 — clear(enter에서 나눔)
- `enter_build(a, cx)` — 방 입장 — build(enter에서 나눔)
- `enter_finish(a, cx)` — 방 입장 — finish(enter에서 나눔)
- `zone(x, y)` — 좌표의 지형 종류(0 바닥 · 2 포자 풀숲 · 3 웅덩이)
- `threat(x, y, r, self, nr)` — 반경 안에서 가장 가까운 위협(플레이어 또는 다른 몬스터)
- `los(x1, y1, x2, y2)` — 두 점 사이 시야가 트였는지(풀숲·장애물에 가리면 false)
- `blk(x, y, m, nc)` — 좌표가 장애물(바위·광물·산호)에 막혔는지
- `mv(o, mx, my, m, nc)` — 장애물을 피해 객체를 옮김(막히면 축별로 미끄러짐)
- `pickDir(o, a, look, m = 30)` — 가려는 방향이 막혔으면 비켜 갈 방향을 고름
- `steer(o, a, v, dt, m = 30)` — 방향을 골라 속도만큼 이동, 끼면 비켜 가기 값(stk)을 바꿈
- `nearCover(o, th, w)` — 가까운 엄폐물(바위·광물) 찾기
- `nearPool(o, th)` — 가까운 웅덩이 찾기

### `src/scene/core_zone.js` — G 메서드 6개

- `nextZone()` — 2구역
- `mkSpr(e)` — 몬스터 스프라이트·레벨 글자 만들기
- `hudVis(v)` — HUD 전체 보이기/숨기기(연출 중)
- `cineStart(dur, fn, end)` — 연출 시작: 조작 멈추고 HUD 숨김, 끝나면 콜백
- `cineU(dt)` — 연출 진행(스페이스·엔터로 건너뛰기)
- `revive()` — 갑각 3단계 부활: 껍질을 벗고 체력 일부로 다시 일어남 [훅: sound_link]

### `src/scene/core_save.js` — G 메서드 9개

- `saveG()` — ----- v33: 저장 · 이어하기 · 그래픽 끊김 대응 -----
- `clearSave()` — 저장 지우기(localStorage 'vp_save')
- `loadSave()` — 저장 불러오기(형식이 맞을 때만)
- `resumeAsk(sv)` — 저장이 있으면 "이어하기/새로 하기" 창
- `rsClose()` — 이어하기 창 닫기
- `resume(sv)` — 저장값으로 진행 상태 되살리기
- `freeTex(lv, z)` — 다른 구역으로 갈 때 안 쓰는 방 텍스처 지우기
- `glWatch()` — WebGL 문맥을 잃으면 안내 띄우고 되살아나면 다시 그림
- `end(a, b, c, tip)` — 게임 오버 화면: 쓰러진 몸(채도 뺌·꼬리 꺾임)·균사·공허 입자, 기록 칸, '다음엔' 팁, 다시 시작 / 제목으로 [훅: sound_link, hitstop_end, pad_buzz, easy_mode]

### `src/scene/core_upd.js` — G 메서드 14개

- `update(t, ms)` — Phaser 매 프레임 진입점: upd()를 오류 보호 안에서 부름 [훅: hitstop_end]
- `upd(t, ms)` — 매 프레임 본체: 입력·이동·전투·몬스터·생태·HUD 갱신
- `upd_pre(t, ms, ctx)` — 매 프레임 갱신 — pre(upd에서 나눔)
- `upd_input(t, ms, ctx)` — 매 프레임 갱신 — input(upd에서 나눔)
- `upd_move(t, ms, ctx)` — 매 프레임 갱신 — move(upd에서 나눔)
- `upd_world(t, ms, ctx)` — 매 프레임 갱신 — world(upd에서 나눔)
- `upd_room(t, ms, ctx)` — 매 프레임 갱신 — room(upd에서 나눔)
- `upd_eat(t, ms, ctx)` — 매 프레임 갱신 — eat(upd에서 나눔)
- `upd_systems(t, ms, ctx)` — 매 프레임 갱신 — systems(upd에서 나눔)
- `upd_death(t, ms, ctx)` — 매 프레임 갱신 — death(upd에서 나눔)
- `upd_finish(t, ms, ctx)` — 매 프레임 갱신 — finish(upd에서 나눔)
- `vShk()` — 공허 보스전(틈 너머의 관찰자 · 공허 앵무조개): 화면 흔들림을 세기 35% · 길이 60%로
- `fTex(f)` — 먹이 텍스처 키(모양 변형 중 하나를 골라 고정)
- `skin(o, b)` — 몬스터 그림 변형 고르기(개체마다 고정)

### `src/scene/player.js` — G 메서드 27개

- `v136Consume0(f)` — 먹이 섭취 기본 처리(에너지·재료·흩어지는 조각)
- `tox(p)` — 독 웅덩이 피해 연출(몸 붉게·화면 흔들림·-0.6)
- `worm(dt, t, spd, sp)` — 플레이어 몸(머리·마디) 위치·각도 갱신
- `hurt(d, src, m)` — 플레이어가 피해를 받음(회피·벽·방패·반사 처리 포함) [훅: sound_link, hitstop_end, pad_buzz]
- `kill(m)` — 몬스터 처치: 보스·종류별 처리, 경험치·재료, 사체 [훅: sound_link, pad_buzz, eco_dex_hook]
- `bite()` — 물기 공격(계통별 범위·피해, 몬스터·보스·거품 판정) [훅: sound_link, hitstop_end]
- `slash(m, dx, dy, d)` — 낫그늘의 베기 공격 연출·판정
- `fire(x, y, a, m)` — 가시 투사체 쏘기 [훅: sound_link]
- `prjU(dt, p)` — 가시 투사체 이동·명중
- `boom(x, y, p, df, bm)` — 공허 폭발(범위 피해 연출)
- `pop(t, x, y)` — 머리 위 짧은 알림 글자
- `regen(dt)` — 방 안 먹이 다시 자라기
- `deathFx(m)` — 몬스터가 죽을 때 조각·빛 연출
- `skinKey(L)` — 계통 단계로 몸 텍스처 키 만들기
- `wormSkin()` — 진화 단계에 맞게 몸 텍스처 바꾸기
- `dtx(x, y, t, c)` — ----- 계통 능력 -----
- `dmgM(m, d, q)` — 몬스터에게 피해(배율·흰 번쩍임·처치 확인)
- `gulp(m)` — 포식 3단계: 약한 적 통째 삼키기 [훅: sound_link]
- `feed()` — 포식 성장: 물어서 처치하면 최대 체력·체력 증가 [훅: sound_link]
- `sdmg()` — 뱉기(구체) 기본 피해
- `spit()` — 공허 계통 구체 뱉기
- `pprjU(dt)` — 플레이어 구체 이동·명중, 대시·가속 시간 감소 [훅: sound_link]
- `famAdd(x, y)` — 공허 동료(작은 공허체) 추가
- `famU(dt)` — 공허 동료 따라오기·공격
- `exc(m)` — 몬스터 머리 위 "!" 표시
- `ess(n, x, y)` — 공허 정수 얻기(공허 계통이면 체력 회복)
- `dmul(m, bt)` — 받는 피해 배율: 숨은 산호충 ×0.5 · 감시자 등(약점) ×1.6 / 앞껍질 ×0.5

### `src/scene/player_skill.js` — G 메서드 20개

- `atkU(dt, k)` — 갑각(가장 높은 계통): 기본 박치기가 느리지만(재사용 0.9초) 피해 ×1.3. 누르고 있으면 차지(최대 1.2초) — 차지할수록 이동이 느려지고(최대 −55%) 떼면 피해 최대 ×2.8 · 더 멀리 들이받음 · 파편 더 많이
- `dshU(dt, k)` — 완벽 회피: 공격이 닿기 직전(대시 시작 0.2초 안)에 피하면 '완벽 회피!' — 0.25초 느려지는 연출 + 재사용 절반 즉시 회복
- `dshFx(x, y, a)` — 대시 잔상 연출 [훅: sound_link]
- `dshBtn()` — 대시 버튼(쿨타임 원) 그리기
- `cryAtk(sl)` — 수정이 있으면 기본 공격(박치기/물기)이 '수정 박치기': 피해 ×1.7(갑각 3단계 ×1.9) · 재사용 +0.5초(느리지만 강함) · 맞히면 수정 1개 소모 + 수정 파편이 튀는 충돌 연출
- `slamF(f)` — 갑각 박치기: 세게 물기 + 기절 [훅: sound_link]
- `chgDraw(g)` — 차지 그림: 머리 둘레 수정 고리가 커지고 수정 셋이 빨라짐, 다 차면 하얗게 깜빡
- `skUse()` — ----- 특수 스킬 -----
- `skU(dt)` — 특수 스킬 진행(돌진·소용돌이 등)과 쿨타임
- `skHud()` — 특수 스킬 버튼·쿨타임 표시
- `dshDodge(src)` — v87: 회피는 회색 작은 'miss'만 (완벽 회피 대사·번쩍임·느려짐 없음, 재사용 절반 회복만 조용히 남김)
- `brDeg()` — v49: 물기 범위 = R1 둥근 부채꼴 확정, 각도 좁힘 (반지름 58 · 기본 ±40°, 테스트용 window.__vpBRA = 각도) + 턱 다무는 모션
- `aimAssist()` — 조준 보정 (v50): 앞쪽 ±60°·거리 84 안의 가장 가까운 일반 몬스터 쪽으로 머리를 돌림. 테스트에서 끄기: window.__vpNoAim=1
- `brPoly()` — 물기 범위 다각형(계통·단계별, 캐시)
- `inBite(dx, dy, fx, fy, ex)` — 판정 = 부채꼴 안 또는 테두리 6px 이내 (보스 추가 사거리 ex는 (64+ex)/64배로 키움)
- `domK()` — 판정·피해는 물기 그대로(바로 앞 적은 물기로 맞음 → 보스·특수 장치도 그대로). 공허는 빗나가면 구체가 날아감.
- `bmAdd(m, an)` — 물린 자국 표시 추가
- `orbPop(x, y)` — 구체가 터진 자리 표시
- `orbShoot(hit)` — 공허 구체: 공허 1단계 = 곧게 날아감 · 2단계부터 앞쪽 ±40° 적을 따라가고 맞으면 둔화. 큰 보스에게는 절반. [훅: sound_link]
- `brDraw(dt)` — 물린 자국·물기 범위 그리기

### `src/scene/player_jaw.js` — G 메서드 15개

- `pjBlade(sg, r)` — 칼날 턱 한쪽(머리 기준 좌표, sg=±1 위/아래): 밑동이 두껍고 바깥으로 휘었다가 끝이 날카롭게 안쪽으로 — 안쪽 날에 톱니 둘
- `pjPix(g, Q, wf, toW, al)` — 픽셀 칼날 (v75): 머리 기준 좌표의 다각형 Q를 1칸 격자로 채움 — 정지 그림 skBlade와 같은 규칙(흰 날 wf · 둘레 어두운 테두리). toW = 칸 좌표 → 화면 좌표
- `pjU()` — 포식 계통 턱 그리기(매 프레임 후)
- `dvUse()` — 닫히는 순간: 체력 30% 이하 일반 몬스터 = 통째로 삼킴(gulp) + 체력 25% 회복 / 그 밖 = 물기 ×3 피해 + 출혈 + 체력 6. 재사용 6초(빗나가면 2.5초)
- `dvU(dt)` — 삼키기(삼키는 중인 적) 연출 갱신
- `cdU(dt)` — 갑각 수정 돌진: 짧게(약 110px) 돌진, 처음 부딪힌 적에게 큰 피해 + 멀리 밀쳐 냄 + 충격 고리·수정 파편, 부딪히면 그 자리에서 멈춤
- `pjOn()` — 포식 턱 그리기 켜기
- `fangPts(sg, op)` — 테두리도 끝으로 갈수록 가늘게(3.2→1.0) → 테두리까지 포함해 눈에 보이는 틈 ≥ 약 3.8px.
- `jawDraw(g, q, al)` — 턱 모양 그리기(열림 정도)
- `rkBurst(m)` — 땅울음 솟구치기 (v51): 화면 흔들림은 가까울 때만 약하게, 대신 솟은 자리에 땅 갈라짐 + 흙 튐
- `bodyHp(g)` — 몸 위 작은 체력: 최근 2.5초 안에 맞았거나 체력 35% 미만일 때만
- `cryBlock(d, src, m)` — 반사 비율 CRR(테스트로 정함). window.__vpCR로 바꿔 볼 수 있음.
- `cryBTex()` — 등의 수정: 더 크고 진한 테두리(옅은 갑각 몸 위에서도 보이게) · 살짝 반짝임
- `wormDeco()` — 갑각 계통 등 수정 장식
- `consume(f)` — 먹이 섭취: 결정이면 보상 선택 처리 [훅: sound_link]

### `src/scene/evolve.js` — G 메서드 35개

- `lvl(e)` — 몬스터 레벨 정하기(방 깊이·구역 기준)
- `xpn()` — 다음 레벨까지 필요한 경험치
- `gainXp(v)` — 경험치 얻기, 레벨 업 [훅: sound_link]
- `recalc()` — 레벨·계통으로 능력치 다시 계산(속도·체력·물기) [훅: easy_mode]
- `lcost(k)` — 계통 다음 단계 비용
- `lmax()` — 구역별 탈피 한계(1구역 3번)
- `lavail(k)` — 계통별 쓸 수 있는 재료
- `nodeLock(k)` — 진화 노드가 잠긴 이유(빈 문자열이면 열림)
- `nodeOk(k)` — 진화 노드를 고를 수 있는지
- `canMolt()` — 탈피할 수 있는 계통이 있는지
- `moltPts()` — 탈피 가능 표시용 점수
- `moltSafe()` — 지금 탈피해도 안전한지(적·보스 없음)
- `moltOpen()` — 탈피(진화) 창 열기
- `moltRefresh()` — 탈피 창 내용 다시 그리기
- `moltLadder(i, k, x0, y0, sel, lk)` — 탈피 창 카드 아래 칸: 단계 사다리(지난 단계 = 계통 색, 다음 단계 = 고리) + 그 계통으로 탈피했을 때의 몸
- `moltU(t)` — 탈피 창 조작(키보드)·미리보기 몸
- `moltTap(x, y)` — 탈피 창 터치 처리
- `moltClose()` — 탈피 창 닫기
- `moltAskX()` — 탈피 확인 창 닫기
- `moltDone(ok)` — 탈피 확정: 재료 쓰고 계통 단계 올림(ok = 확인 창에서 이미 확인함) [훅: sound_link, pad_buzz]
- `linPre()` — 공허 둔화: 이동 전 위치 기억
- `linPost(dt)` — 공허 둔화: 이동량 절반으로 되돌림
- `artImg(A, key, x, y, h, dep)` — v60: 그림 도우미 — 진화 나무 · 계통 기초 슬라이드 · 게임 설명에서 같이 씀
- `artWorm(A, x, y, L, sc, dep)` — 벌레 한 마리(머리 + 마디 4, 오른쪽을 봄). 포식 턱이 있는 머리 그림(wh_)을 씀
- `artLv(k, j)` — 그림용 계통 단계 묶음
- `artScene(A, kind, k, cx, cy, s, dep)` — 장면 그림: kind 'atk'(기본 공격) | 'sk'(특수 스킬), 계통 k, 가운데 (cx,cy), 배율 s — 대략 가로 ±62 · 세로 ±26
- `treePos(k, j)` — 진화 나무 노드 위치
- `treeCard(k)` — 진화 나무 설명 카드 위치
- `treeDraw()` — 진화 나무 그리기
- `treeTap(x, y)` — 진화 나무 터치 처리
- `treeClose()` — 진화 나무 닫기
- `treeOpen()` — v98: 진화 나무 화면 없앰 (T 키 · 퀘스트 패널 누르기 · 게임 설명 버튼 모두)
- `xpDraw(g)` — 경험치 막대: 화면 맨 밑, 얇고 연하게
- `moStart(k)` — v45: 물기·섭취 모션 = M3 용수철 꿈틀 (확정)
- `moApply(dt)` — 플레이어 머리 움직임 보정(먹는 동안 먹이 쪽으로)
