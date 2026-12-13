# 코드 지도 — 일반 몬스터 AI

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

### `src/scene/monsters/common.js` — G 메서드 1개

- `foe(dt, p)` — 매 프레임 지금 방 몬스터마다 this[m.k+'AI'] 호출(낫그늘은 khaAI2), 겹침 밀어내기

### `src/scene/monsters/kha.js` — G 메서드 17개

- `khaWalk(m, s, rot)` — 낫그늘: 실제로 움직인 거리만큼 걸음이 나아감 → 다리 그림 2장 번갈아 + 들썩 + 좌우로 조금 · 바닥 그림자
- `khaSpot(m)` — 숨어서 진동 감지(천천히 몸을 돌림) → 매복 덮치기(집게로 잡음, 잠깐 느려짐) → 꼬리 독침 · 쫓기(다가가기↔멈춤) · 다치면 위협 자세 후 은신처로 물러나 회복
- `khaHide(m, on)` — 낫그늘 숨기/드러내기(색·깊이)
- `khaAI2(m, dt, p)` — 낫그늘 AI(v140 전갈식): 숨기·매복·집게·독침·먹이 사냥·쫓기·위협·후퇴 (상태 m.st)
- `khaAI2_hide(m, dt, p, c)` — 낫그늘 AI — 'hide' 상태(khaAI2에서 나눔)
- `khaAI2_idle(m, dt, p, c)` — 낫그늘 AI — 'idle' 상태(khaAI2에서 나눔)
- `khaAI2_hunt(m, dt, p, c)` — 낫그늘 AI — 'hunt' 상태(khaAI2에서 나눔)
- `khaAI2_eat(m, dt, p, c)` — 낫그늘 AI — 'eat' 상태(khaAI2에서 나눔)
- `khaAI2_chase(m, dt, p, c)` — 낫그늘 AI — 'chase' 상태(khaAI2에서 나눔)
- `khaAI2_claw0(m, dt, p, c)` — 낫그늘 AI — 'claw0' 상태(khaAI2에서 나눔)
- `khaAI2_claw(m, dt, p, c)` — 낫그늘 AI — 'claw' 상태(khaAI2에서 나눔)
- `khaAI2_ambush(m, dt, p, c)` — 낫그늘 AI — 'ambush' 상태(khaAI2에서 나눔)
- `khaAI2_sting(m, dt, p, c)` — 낫그늘 AI — 'sting' 상태(khaAI2에서 나눔)
- `khaAI2_rec(m, dt, p, c)` — 낫그늘 AI — 'rec' 상태(khaAI2에서 나눔)
- `khaAI2_threat(m, dt, p, c)` — 낫그늘 AI — 'threat' 상태(khaAI2에서 나눔)
- `khaAI2_flee(m, dt, p, c)` — 낫그늘 AI — 'flee' 상태(khaAI2에서 나눔)
- `khaAI2_default(m, dt, p, c)` — 낫그늘 AI — 'default' 상태(khaAI2에서 나눔)

### `src/scene/monsters/rek.js` — G 메서드 3개

- `rekAI(m, dt, p)` — 땅울음 AI: 땅속 이동·진동 추적·솟구쳐 물기(상태 m.st)
- `rkClod(x, y, a, pw = 1)` — v127 흙덩이: 포물선으로 튀었다가 떨어져 사라짐 (pw = 세기)
- `rkTrail(m)` — v128 지나온 길의 흙덩이 자국: 둔덕 뒤쪽 바닥에 흙덩이를 깔고 천천히 사라짐(잔상)

### `src/scene/monsters/gna.js` — G 메서드 1개

- `gnaAI(m, dt, p)` — 제르사이 유생 AI: 결정 갉기·숨기·웅크리기(상태 m.st)

### `src/scene/monsters/lmp.js` — G 메서드 2개

- `lmpAI(m, dt, p)` — 공허 칠성장어: 눈이 없어 좁게만 느낀다 → 다가와 한 입 물고 도망 · 몸이 주기적으로 반투명해짐
- `lmpBite(m)` — 칠성장어 물기 연출·피해

### `src/scene/monsters/vdl.js` — G 메서드 1개

- `vdlAI(m, dt, p)` — 공허체 AI: 맴돌다 내리꽂기

### `src/scene/monsters/zone2.js` — G 메서드 19개

- `eshot(x, y, a, o)` — 적 투사체 쏘기 [훅: sound_link]
- `eprjU(dt, p)` — 적 투사체 이동·명중
- `spnAI(m, dt, p)` — 가시 산호충: 산호 속(받는 피해 ×0.5)에서 노란 조준선 0.55초 → 가시 3연발 · 산호가 부서지면 2초 기절 후 노출
- `spnLos(m, p, hid)` — 산호충 시야(숨은 곳 보정)
- `lspAI(m, dt, p)` — 빛 포자: 플레이어가 빛줄기에 닿아 있을 때만 0.4초 예고 후 빛 화살
- `qnAI(m, dt, p)` — 산호 여왕 (정예): 거리를 두고 맴돌다 7.5초마다 분홍 원 1초 예고 → 산호 감옥 + 감옥 벽에 가시 산호충 소환 · 붙으면 물기
- `cage(m, cx, cy)` — 산호 감옥 만들기(2구역)
- `wdAI(m, dt, p)` — 감시자 (정예): 빛줄기로 플레이어를 쫓고(선회 느림), 1.2초 비추면 0.85초 붉은 충전 → 광선 · 등 뒤에 붙어 있으면 꼬리치기
- `laser(m, q)` — 감시자 광선 판정
- `beams()` — 빛줄기: 등불 기둥(회전) + 감시자의 미끼 등불 · 기둥·바위가 그림자를 만든다
- `beamU(dt)` — 광선·회전 벽 갱신
- `v153Flash(x, y, c)` — v153 2구역 생태: 산호충·감시자·산호 여왕·빛 포자·개구리
- `spnHunt(m, dt, p, d, hid)` — 성공 60% → 4초 소화(쏘지 않음) + 배부름 18~25초 / 놓치면 그 산호를 10초 동안 먹이들이 알아챔(m.sv)
- `v153Glow(m)` — 빛나는 곳(산호·감시자 앞·광물) 근처 한 점 — 빛 포자가 끌려감
- `v153Lit(x, y)` — 감시자 빛줄기 안인지(낫그늘이 은신처를 고를 때 피함)
- `wdPrey(m, dt)` — 감시자: 쉬는 동안(idle) 빛줄기 앞 300px·±18°에 든 낫그늘·개구리를 1.2초 붙잡았다가 광선. 플레이어를 쫓은 뒤 6초·사냥 뒤 9초는 먹이를 안 봄. 사냥 중 빛에 들키거나 160px 안이면 바로 플레이어로
- `v153Zap(m, q)` — 광선에 맞은 먹이: 개구리·낫그늘 → 사체(균사 순환으로)
- `qnIdle(m, dt, d)` — 씹는 동안은 감지 180px, 들키면 0.6초 뒤 '!'. 한 번 먹으면 14~20초 쉼
- `v153Tongue(f, q)` — 개구리 혀: 앉은 개구리 50px 안으로 떠 온 빛 포자를 낚아챔
