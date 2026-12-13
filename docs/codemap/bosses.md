# 코드 지도 — 중간·최종 보스

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

### `src/scene/bosses/mid_common.js` — G 메서드 21개

- `bossStart()` — 최종 보스 시작(swStart로)
- `emoTex()` — 가장자리 눈의 빛살 탄(obs.js)의 그림 — 옛 emTex에서 살아 있던 것만
- `mbBushNear(x, y, R)` — 풀숲 가까이인지
- `mbLos(x1, y1, x2, y2)` — 보스용 시야 확인(촘촘하게)
- `mqStart(k)` — ----- 퀘스트 -----
- `mqRift(a)` — 특수 퀘스트 균열 표시
- `mbEnter()` — ----- 중간 보스 방 ----- [훅: sound_link]
- `mbReturn()` — 중간 보스 방에서 원래 방으로 돌아가기
- `mbBar(g, m)` — 중간 보스 체력바
- `mbMul(m, bt)` — 중간 보스 피해 배율(갑주·공중 등)
- `mbDie(m)` — 중간 보스 쓰러짐: 보상·귀환문 [훅: sound_link]
- `mbWin()` — 중간 보스 승리 처리(기록·스킬)
- `telAdd(o)` — ----- 예고 (원 · 선 · 부채꼴) -----
- `telIn(q, x, y)` — 예고 영역 안인지(원·선)
- `ringPts(q, f)` — 고리 예고 점 목록
- `telU(dt)` — 공격 예고 그리기·발동
- `mbbU(dt, p)` — 중간 보스 탄 이동·명중
- `mbShot(x, y, a, v, dmg, src, m, tx)` — 중간 보스 탄 쏘기
- `mbU(dt, p)` — 중간 보스 방 매 프레임(예고·탄·스킬)
- `mb30Tex()` — v30: 중간 보스 교체 (허기의 왕관 · 숨 쉬는 산호 환초 · 틈 너머의 관찰자)
- `mbBite(fx, fy)` — 중간 보스 방에서 물기 판정

### `src/scene/bosses/hcr.js` — G 메서드 22개

- `hcrAI(m, dt, p)` — 허기의 왕관
- `hcrAI_crown(m, dt, p, c)` — 허기의 왕관 AI — 'crown' 상태(hcrAI에서 나눔)
- `hcrAI_jrain(m, dt, p, c)` — 허기의 왕관 AI — 'jrain' 상태(hcrAI에서 나눔)
- `hcrAI_spinW(m, dt, p, c)` — 허기의 왕관 AI — 'spinW' 상태(hcrAI에서 나눔)
- `hcrAI_spin(m, dt, p, c)` — 허기의 왕관 AI — 'spin' 상태(hcrAI에서 나눔)
- `hcrAI_scatter(m, dt, p, c)` — 허기의 왕관 AI — 'scatter' 상태(hcrAI에서 나눔)
- `hcrAI_clamp(m, dt, p, c)` — 허기의 왕관 AI — 'clamp' 상태(hcrAI에서 나눔)
- `hcrAI_inhaleW(m, dt, p, c)` — 허기의 왕관 AI — 'inhaleW' 상태(hcrAI에서 나눔)
- `hcrAI_inhale(m, dt, p, c)` — 허기의 왕관 AI — 'inhale' 상태(hcrAI에서 나눔)
- `hcClamp(m, D, en)` — v76: 허기의 왕관 — 맞물림 더 어렵게 (예고 0.75초, 닫힘 속도 760, 체력 60% 아래면 두 쌍이 엇갈려 닫힘 0.3초 차)
- `hcLunge(m, j, en)` — 난이도 단계 = 보스 df(레벨 배율) 1.5 / 2.1 기준 + 체력 50% 아래면 한 단계 더: 0 = 30px 앞에서 멈춤 · 1 = 2연속 · 2+ = 3연속(빠르게)
- `hcPair(m, k, en)` — 쌍 k = 턱 k와 k+3 (서로 반대편). 처음 0.3 / 0.9 / 1.5초에 차례로, 그 뒤 쌍마다 1.8 / 2.4 / 2.0(난이도 단계마다 −0.2)초 간격
- `hcCross(m, A, B, en)` — 허기의 왕관: 엇갈려 베기
- `hcTeeth(m, now)` — 턱마다 톱날 이빨 한 쌍(픽셀): 평소 다물었다 벌렸다 · 겨눌 때 크게 벌림 · 달려들 때 콱 다묾 · 회전 베기 땐 반쯤
- `hcHit(m, d)` — v87: 허기의 왕관 피격 — 살짝 움찔(눌림) · 분홍빛 번쩍 · 맞은 쪽에서 작은 불꽃 · 작은 피해 숫자
- `hcRain(m, en)` — 턱 비: 턱 6개가 화면 위로 날아올랐다가, 나를 따라 찍히는 붉은 원(0.55초 예고) 위로 0.38초 간격으로 하나씩 내리꽂힘. 그동안 가운데 구멍이 열려 물 수 있음.
- `hcRainU(m, dt, D, en)` — 허기의 왕관: 턱 비 진행
- `hcMarkable()` — 허기 표식(v107~): 회전 베기를 시작할 때 유충 1마리에 표식 → 회전하는 동안 왕관이 그 유충 쪽으로 다가가 회전 원에 닿으면 삼키고 커짐(최대 3) + 체력 6% 회복. 내가 먼저 먹으면 끝.
- `hcMarkGo(m)` — 허기의 왕관: 먹이에 표식
- `hcMarkU(m, dt, g)` — 허기의 왕관: 표식 진행
- `hcPairRain(m, A, B, en)` — 날아올라(rUp) → 위에서 잠깐 대기(rSky) → 나를 따라 찍히는 붉은 원(0.55초) 위로 내리꽂힘(fallW) → 0.5초 박혀 있다(land) → 다시 날아오름 … 흩어짐이 끝날 때까지. 두 턱은 엇갈려서.
- `hcRainStrike(m, j, en)` — 허기의 왕관: 턱 비 한 번 내려찍기

### `src/scene/bosses/gdk.js` — G 메서드 37개

- `gdkShardFly(x0, y0, n)` — v86: 정동 집게왕 — 수정 기둥에서 무기물이 떨어져 나온다
- `gdkTex()` — 2페이즈(체력 50%): 정동을 뜯어 굴린다 — 돌알이 벽·기둥에 튕기며 굴러다니고, 가끔 불러들여 던진다. 몸은 맨살(×1.05), 돌진 2연속
- `gdkKb(vx, vy, t)` — 정동 집게왕: 플레이어 밀려남
- `gdkAI(m, dt, p)` — 정동 집게왕 AI(돌진·내려치기·등반·알·거품, m.st)
- `gdkAI_idle(m, dt, p, c)` — 정동 집게왕 AI — 'idle' 상태(gdkAI에서 나눔)
- `gdkAI_bubW(m, dt, p, c)` — 정동 집게왕 AI — 'bubW' 상태(gdkAI에서 나눔)
- `gdkAI_bub(m, dt, p, c)` — 정동 집게왕 AI — 'bub' 상태(gdkAI에서 나눔)
- `gdkAI_egg(m, dt, p, c)` — 정동 집게왕 AI — 'egg' 상태(gdkAI에서 나눔)
- `gdkAI_chW(m, dt, p, c)` — 정동 집게왕 AI — 'chW' 상태(gdkAI에서 나눔)
- `gdkAI_ch(m, dt, p, c)` — 정동 집게왕 AI — 'ch' 상태(gdkAI에서 나눔)
- `gdkAI_stag(m, dt, p, c)` — 정동 집게왕 AI — 'stag' 상태(gdkAI에서 나눔)
- `gdkAI_stun(m, dt, p, c)` — 정동 집게왕 AI — 'stun' 상태(gdkAI에서 나눔)
- `gdkAI_slW(m, dt, p, c)` — 정동 집게왕 AI — 'slW' 상태(gdkAI에서 나눔)
- `gdkAI_sl(m, dt, p, c)` — 정동 집게왕 AI — 'sl' 상태(gdkAI에서 나눔)
- `gdkAI_plW(m, dt, p, c)` — 정동 집게왕 AI — 'plW' 상태(gdkAI에서 나눔)
- `gdkAI_rain(m, dt, p, c)` — 정동 집게왕 AI — 'rain' 상태(gdkAI에서 나눔)
- `gdkAI_snap(m, dt, p, c)` — 정동 집게왕 AI — 'snap' 상태(gdkAI에서 나눔)
- `gdkAI_swW(m, dt, p, c)` — 정동 집게왕 AI — 'swW' 상태(gdkAI에서 나눔)
- `gdkAI_swp(m, dt, p, c)` — 정동 집게왕 AI — 'swp' 상태(gdkAI에서 나눔)
- `gdkAI_rip(m, dt, p, c)` — 정동 집게왕 AI — 'rip' 상태(gdkAI에서 나눔)
- `gdkAI_call(m, dt, p, c)` — 정동 집게왕 AI — 'call' 상태(gdkAI에서 나눔)
- `gdkAI_thW(m, dt, p, c)` — 정동 집게왕 AI — 'thW' 상태(gdkAI에서 나눔)
- `gdkCharge(m, en, rep, t)` — 정동 집게왕: 돌진
- `gdkSlam(m, D, en)` — 정동 집게왕: 내려치기
- `gdkWave(m, D, en)` — 수정 가시 파도: 바닥을 내리쳐 플레이어 쪽으로 가시가 줄지어 솟는다 (멀리서도)
- `gdkShard(x, y)` — 정동 집게왕: 파편 먹이 떨어뜨림
- `gdkDust(x, y, n)` — 정동 집게왕: 먼지
- `gdkClimb(m)` — 벽·천장에 있는 동안(m.air)은 공격이 닿지 않음
- `gdkClimbU(m, dt, p, D)` — 정동 집게왕: 벽 등반·천장·낙하
- `gdkClimbFx(m, S, g, now)` — 정동 집게왕: 등반 그림 보정
- `gdkEggTex()` — 달라붙은 새끼 게: 공격 버튼 한 번에 하나씩 떼어냄 · 대시로 한 번에 털어냄 · 최대 3마리
- `gdkEgg(m)` — 정동 집게왕: 알 낳기 시작
- `gdkKidsU(m, dt, p, D)` — 정동 집게왕: 알·새끼 게 갱신
- `gdkShake(m, n)` — 정동 집게왕: 달라붙은 새끼 떨어내기
- `gdkEggBreak(m, e)` — 정동 집게왕: 알 깨짐(보상)
- `gdkKidKill(k)` — 정동 집게왕: 새끼 게 죽음
- `gdkBite(m, fx, fy)` — 정동 집게왕 방 물기 판정

### `src/scene/bosses/gdk_bub.js` — G 메서드 27개

- `gdkBubTex()` — 거품: 55~80px/s로 흔들리며 천천히 다가옴 · 닿으면 톡 터지며 피해 7 + 잠깐 느려짐 · 수정 기둥·벽에 닿으면 터짐 · 물거나 구체로 터뜨릴 수 있음 · 8초 뒤 사라짐
- `gdkBubble(m)` — 정동 집게왕: 거품 준비
- `gdkBubFire(m)` — 정동 집게왕: 거품 발사
- `gdkBubPop(b, big)` — 정동 집게왕: 거품 터짐
- `gdkBubU(m, dt, p, D)` — 정동 집게왕: 거품 이동·명중
- `gdkBubBite(m, fx, fy)` — 정동 집게왕: 거품 물어 터뜨리기
- `gdkKidHit(k)` — 정동 집게왕: 새끼 게 맞음
- `gdkEggCTex()` — v95: 수정 알 첫 대 — 글자 대신 금 간 알 그림 + 찌그러짐 + 껍질 조각 + 작은 번쩍
- `gdkEggHit(m, e)` — 정동 집게왕: 알 맞음
- `gdkLay(m)` — v98: 수정 알을 플레이어 둘레 사방에 고르게 던짐 → 새끼 게가 여러 방향에서 다가옴
- `gdkKidStep(m, k, p, v)` — 새끼 게 이동: 플레이어 쪽 + 수정 기둥을 비켜 돌아감
- `gdkKidDie(k)` — 돌진에 깔린 새끼 게: 뒤집히며 빙글 돌다 부스러짐
- `gdkStlTex()` — v103: 떨어지는 종유석 그림 — 천장 바위 뿌리 · 마디진 바위 원뿔 · 옆에 박힌 수정 · 끝은 날카로운 수정
- `gdkDrop(m, D, i)` — 종유석 크기 셋: 작은(0.7) · 중간(1) · 큰(1.4) — 크기에 따라 낙하 범위(반지름 17/24/34) · 피해 · 예고 시간 · 그림 크기가 다름
- `gdkStal(m, x, y, sz)` — 떨어짐: 흔들림은 큰 종유석만 아주 약하게 · 작은 것은 부서져 흩어지고(기둥 없음) · 중간·큰 것은 크기만큼 임시 기둥
- `gdkGeoBreak(m)` — 2페이즈: 등의 정동이 뜯겨 나가며 산산조각 (굴리기·불러들여 던지기 없음)
- `gdkBudTex()` — 봉오리는 3.2초 뒤 꽃이 피며 십자(가로 240 · 세로 200)로 가시가 터짐(마지막 1초는 붉은 십자 예고). 돌진하던 집게왕이 봉오리를 밟으면 그 자리에서 터지고 집게왕이 맞아 휘청(최대 체력 4% · 1.1초).
- `gdkPlantGo(m, D)` — 정동 집게왕: 수정 싹 심기
- `gdkBudFx(b)` — 정동 집게왕: 싹 터짐 연출
- `gdkBudU(m, dt, D)` — 정동 집게왕: 수정 싹 자라기·터짐
- `gdkSmash(m, q)` — 돌진이 수정 기둥을 부수며 지나감 → 부서진 기둥에서 파편 2개 (원래 기둥은 18초 뒤 다시 자람, 종유석 기둥은 사라짐)
- `gdkStunB(m)` — 플레이어의 수정 방패에 몸 공격이 막히면 기절 (3.5초 안에는 다시 안 걸림)
- `gdkSweep(m, D, en)` — 2페이즈: 큰 집게 휘두르기 — 집게를 높이 들고(0.85초) 넓은 부채꼴(반지름 250 · 약 130°)을 크게 휩쓴다
- `gdkSweepFx(m, a)` — 정동 집게왕: 쓸기 연출
- `gdkSnap(m, D)` — 입을 천천히 크게 벌림(예고 0.7초, 앞쪽 붉은 부채꼴) → 콱 닫힘(0.06초) + 흰 번쩍 + 부스러기 + 짧은 흔들림 → 0.25초 문 채로 → 한 번 더 우물우물 → 끝
- `gdkBiteFx(m, a, T)` — 정동 집게왕: 집게 물기 연출
- `gdkBiteHit(m, a)` — 정동 집게왕: 집게 물기 명중

### `src/scene/bosses/obs.js` — G 메서드 19개

- `obsNTex()` — 패턴: 나선 구체 · 촉수 잡기(이때 촉수를 물어 끊을 수 있음, 3개 다 끊으면 기절) · 껍데기 블랙홀(숨음, 끌어당김) · 눈빛 쓸기
- `obsNOff(m)` — 앵무조개 눈·팔 위치
- `obsN2(m, dt, p)` — 공허 앵무조개(2페이즈) AI
- `obsN2_idle(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'idle' 상태(obsN2에서 나눔)
- `obsN2_spW(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'spW' 상태(obsN2에서 나눔)
- `obsN2_spiral(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'spiral' 상태(obsN2에서 나눔)
- `obsN2_grabW(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'grabW' 상태(obsN2에서 나눔)
- `obsN2_grab(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'grab' 상태(obsN2에서 나눔)
- `obsN2_stun(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'stun' 상태(obsN2에서 나눔)
- `obsN2_hideW(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'hideW' 상태(obsN2에서 나눔)
- `obsN2_hide(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'hide' 상태(obsN2에서 나눔)
- `obsN2_sweepW(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'sweepW' 상태(obsN2에서 나눔)
- `obsN2_sweep(m, dt, p, c)` — 공허 앵무조개(2페이즈) AI — 'sweep' 상태(obsN2에서 나눔)
- `obsNBeam(m, o, a)` — 앵무조개 눈빛 판정
- `vdOrbTex()` — v87: 공허 구체 — 검은 핵 · 보랏빛 테 · 별 점 · 소용돌이
- `obsEyeSet(m)` — 관찰자 눈 3단계 그림
- `obsRev(m)` — v88: 2페이즈 등장 — 눈이 틈 앞으로 돌아가며 세 번 깜빡이고, 감긴 채 사라지면 틈이 크게 열리며 나선 껍데기가 빠져나온다 (대사 없음)
- `obsRevU(m, dt, p)` — 관찰자 → 앵무조개 변신 연출
- `obsEyeTex()` — v89: 공허 눈 3단계 색을 누그러뜨림 — 붉은빛 대신 최대 주황빛 (obsE1 연한 살구빛 · obsE2 주황빛)

### `src/scene/bosses/obs_gap.js` — G 메서드 13개

- `obsAI(m, dt, p)` — 틈 너머의 관찰자
- `obsBeam(m, a)` — 관찰자 광선 판정
- `obsClose(m, q)` — 관찰자 가장자리 눈 감기
- `obsTent(g, pts, hp, now, sd)` — 공허 앵무조개 촉수: 고무줄 튕김 대신 문어 다리 — 밑동이 굵고 끝이 가늘며, 끝이 말려 있다가 펴지며 뻗고, 물결이 밑동에서 끝으로 흐름 · 안쪽에 빨판
- `obsWhip(m, q, o, g, dt, now)` — 앵무조개 채찍 촉수
- `obsWhipW(m, o, g, now)` — 쳐들기(예고): 촉수 셋이 입구 위로 올라와 끝을 말아 쥐며 꿈틀
- `obsSpiralU(m, o, dt, D, p)` — 나선 구체: 도는 빠르기가 출렁이고(사인) 중간에 한 번 방향이 뒤집힘 · 곧은 빠른 구체(200)와 휘어 가는 느린 구체(150, 반대로 휨)가 번갈아 → 두 겹이 엇갈리는 길 · 0.85초마다 나를 겨눈 느린 구체 셋(부채꼴)
- `obsNRing(m, o, D, a0)` — 고리: 14발 · 빠름/느림이 번갈아 · 서로 반대로 휨 → 꼬인 두 겹 고리
- `obsLingerStart(m, L)` — 끊지 못한 촉수: 다음 패턴이 끝날 때까지 남아 위에서 내려찍음
- `obsLingerEnd(m)` — 남은 촉수 정리
- `obsLingerU(m, dt, o, g, D, p)` — 남은 촉수 갱신
- `obsLingerCut(m, t)` — 촉수 끊기
- `obsNBite(m, fx, fy)` — 물기: 잡기 중 촉수 + 내려찍고 누워 있는 촉수

### `src/scene/bosses/sw.js` — G 메서드 35개

- `swTex()` — 무리 = 유충 점(m.P) 수백 개가 목표 위치(q.tx,q.ty)로 흘러간다. 판정은 점이 아니라 예고 모양으로 한다.
- `swTex0()` — 최종 보스 텍스처(여왕·유충) 만들기
- `swCaps(cl)` — 손바닥 손가락 끝 모양
- `swInPalm(u, v, cl)` — 손바닥 안인지(손 좌표계)
- `swPalmPts(cl, n)` — 손바닥 안 무작위 점
- `swHitPalm(x, y, H)` — 좌표가 손바닥에 닿는지
- `swPalmW(H, u, v)` — 손 좌표 → 화면 좌표
- `swPalmDraw(g, H, col, al)` — 손바닥 그리기
- `swToPalm(m, H, i0, n, oy)` — 손바닥 모양으로 점 목표 배치 (i0부터 n개)
- `swStart()` — 최종 보스 「한 몸의 무리」 시작: 방 정리·입장 연출 [훅: sound_link]
- `swBar(g, m)` — 최종 보스 체력바
- `swDraw(m)` — 무리(유충 점들) 그리기
- `swMove(m, dt, k)` — 유충들을 목표 자리로
- `swAlive(m)` — 살아 있는 유충 수
- `swHurt(m, v, src, cd)` — 공격 판정 도우미: 플레이어가 맞으면 피해
- `swFood(m, x, y, n)` — 흩어질 때 유충이 먹이로 떨어짐
- `swExpose(m, t, food)` — 무리가 흩어져 여왕이 드러남
- `swPick(m)` — 다음 패턴 고르기
- `swAI(m, dt, p)` — 최종 보스 AI: 패턴 진행(sw_이름0 준비 → sw_이름 진행)
- `swIdle(m, dt, p)` — 평소: 여왕이 무리에 싸여 떠다닌다 (2페이즈는 거대 유충 몸)
- `swBody(m, dt, p, chase)` — 무리 몸 모양(쫓기/모이기)
- `swScatter(m, dt)` — 흩어진 상태
- `sw_fist0(m, p, K)` — ---------- 기본기 ----------
- `sw_fist(m, dt, p, K)` — 패턴: 주먹
- `sw_wave0(m, p, K)` — 패턴 준비: 파도
- `sw_wave(m, dt, p, K)` — 패턴: 파도(틈으로 피하기)
- `sw_ring0(m, p, K)` — 패턴 준비: 고리
- `sw_ring(m, dt, p, K)` — 패턴: 좁혀 오는 고리
- `swInGap(a, G)` — 각도가 고리 틈 안인지
- `swOnRing(x, y, cx, cy, R, G, sy, th)` — 좌표가 고리 위인지
- `swRingDraw(g, cx, cy, R, G, al, pu, sy)` — 고리 그리기
- `sw_galaxy0(m, p, K)` — ---------- 1페이즈: 은하 소용돌이 → 고리 ----------
- `sw_galaxy(m, dt, p, K)` — 패턴: 은하(별똥)
- `sw_rain0(m, p, K)` — ---------- 1페이즈: 유충 비 + 혜성 ----------
- `sw_rain(m, dt, p, K)` — 패턴: 유충 비

### `src/scene/bosses/sw_palm.js` — G 메서드 15개

- `sw_press0(m, p, K)` — ---------- 손바닥 ② 누르기 ----------
- `swPressNew(m, p, K)` — 누르기 손 새로
- `sw_press(m, dt, p, K)` — 패턴: 손바닥 누르기
- `sw_grab0(m, p, K)` — ---------- 손바닥 ③ 밑에서 잡아채기 ----------
- `swGrabNew(m, p, K)` — 잡기 손 새로
- `sw_grab(m, dt, p, K)` — 패턴: 잡기
- `sw_palms0(m, p, K)` — ---------- 2페이즈: 손바닥 ① 달려와 합쳐지기 (+ 블랙홀 → 초신성) ----------
- `sw_palms(m, dt, p, K)` — 패턴: 두 손바닥
- `sw_mitosis0(m, p, K)` — ---------- 2페이즈: 세포 분열 + 진짜 여왕 ----------
- `sw_mitosis(m, dt, p, K)` — 패턴: 세포 분열
- `swBite(fx, fy)` — 무는 동작: 가짜 무리는 터져 먹이가 된다
- `sw_orbit0(m, p, K)` — ---------- 2페이즈: 행성 고리 + 펄서 ----------
- `sw_orbit(m, dt, p, K)` — 패턴: 행성 궤도
- `sw_tide0(m, p, K)` — ---------- 2페이즈 (체력 15% 이하): 밀물 + 잡아채는 손 ----------
- `sw_tide(m, dt, p, K)` — 패턴: 밀물

### `src/scene/bosses/sw_late.js` — G 메서드 17개

- `swTrans(m)` — ---------- 변신: 여왕이 무리를 입는다 ----------
- `swTransU(m, dt)` — 2페이즈로 넘어가는 연출
- `swDie(m)` — ---------- 처치 ----------
- `swDanger(x, y)` — 자동 테스트용: 지금 위험한 자리인가 (예고 포함)
- `sw_ring30(m, p, K)` — v38: 1페이즈 세 겹 고리 (틈이 계단처럼 어긋난다)
- `sw_ring3(m, dt, p, K)` — 패턴: 세 겹 고리
- `swMcFrom(m, K)` — v38: 세포 분열 무리가 다음 패턴이 끝날 때까지 남아 쫓아온다
- `swMcU(m, dt, p)` — 분열한 작은 무리 쫓아오기
- `swMcMerge(m)` — 분열한 무리 다시 합치기
- `swMcBite(m, fx, fy)` — 분열한 무리 물기
- `sw_ringr0(m, p, K)` — v39: 1페이즈 R1 — 회전하는 세 겹 고리
- `sw_ringr(m, dt, p, K)` — 패턴: 회전하는 고리
- `sw_ringc0(m, p, K)` — v39: 2페이즈 R3 — 쫓아오는 고리 (어렵게)
- `sw_ringc(m, dt, p, K)` — 패턴: 쫓아오는 고리
- `sw_gstar0(m, p, K)` — v39: G3 별똥 은하 + 은하 끝의 금빛 유도탄
- `sw_gstar(m, dt, p, K)` — 패턴: 금빛 별 유도탄
- `swMsU(m, dt, p)` — 금빛 유도탄 (패턴이 끝나도 수명 동안 쫓아온다)

### `src/scene/bosses/sw_hand.js` — G 메서드 12개

- `sw_hand0(m, p, K)` — ② 그 손이 손가락 끝으로 서서 나를 따라 걸어오며 찍는다 → 박혀 있는 손끝마디를 물면 터지고 느려진다 → 다섯 개를 다 터뜨리면 멈추고 무너진다
- `swHandLanes(K)` — 손 쓸기 줄 위치
- `sw_hand(m, dt, p, K)` — 패턴: 따라 걷는 손
- `swHandStart(m, p, K)` — 손 패턴 시작
- `swHandTipsAt(K, H)` — 손가락 끝 위치
- `swHandStep(m, p, K)` — 손 한 걸음
- `swHandWalk(m, dt, p, K)` — 손 걷기 진행
- `swHandTips()` — 박혀 있는 손끝마디 (자동 테스트·물기 판정용)
- `swHandBite(m, fx, fy)` — 손가락 끝 물기
- `sw_hole0(m, p, K)` — 블랙홀: 손바닥 없이 무리가 바로 소용돌이치며 빨려 든다
- `sw_hole(m, dt, p, K)` — 패턴: 블랙홀
- `swImplode(m, x, y, s, P)` — v39 엔딩 직전: 빨려 드는 정적 (E1) — 무리가 여왕 한 점으로 빨려 들고, 빛이 꺼진 뒤 그 한 점에서 끝난다
