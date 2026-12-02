# 코드 지도 (CODEMAP)

> 이 파일은 `python3 tools/codemap.py`가 만든다. 손으로 고치지 말고 소스 주석을 고친 뒤 다시 돌린다.
> 메서드 설명 = 소스에서 메서드 바로 위 `// 한 줄 설명`. `[훅: 파일]` = `src/hooks/`의 그 파일이 이 메서드를 감싼다(동작이 메서드 본문 밖에서 더해짐).

## 파일 색인 (한 줄씩 · 메서드 목록은 아래 '파일별 목록')

- `src/boot.js` — 멈춤 대책·오류 보고·전체 화면·렌더 배율
- `src/core/config.js` — 설정 수치(C), 공용 상수·작은 함수, 계통·스킬 표(LN·ND …)
- `src/eco/data.js` — 생태 먹이 관계: ECO(생물 이름) · ECOW(먹는 쪽 > 먹히는 쪽) · ECON(관계 수)
- `src/assets/images.js` — 그림(PNG)을 불러오는 표. 'asset:경로'는 빌드할 때 assets/ 의 PNG가 data URI로 들어간다
- `src/assets/images_art.js` — [아트팀] 출구 고리·산호 변형·결정 기둥 그림 (tools/art/gen_art_assets.py 가 assets/art/ 에 만든다)
- `src/gfx/v117_worm.js` — v117 플레이어 몸 음영·배경 노이즈 도우미
- `src/gfx/textures.js` — 버전별 그림 묶음을 Phaser 텍스처로 올리는 함수(vNNNTex) · 진드기 등짐 · 광물 밑동
- `src/gfx/art_tex.js` — [아트팀] 새 그림을 게임 텍스처로 등록 — 기존 키는 건드리지 않고 새 키만 더한다
- `src/gfx/eco_bg.js` — 방 이름에 맞는 바닥 장식(400x180 캔버스를 2배로)
- `src/gfx/skin.js` — 진화 계통별 몸 모양 텍스처
- `src/gfx/make_all.js` — 임시 픽셀 이미지 생성: disc · tex · worm · makeAll(부팅 때 텍스처 전부)
- `src/gfx/zone2.js` — 2구역 텍스처
- `src/level/shapes.js` — 웅덩이·바위 모양 도우미(inL · pbox · poolTex · rockTex)
- `src/level/gen.js` — 구역 생성(4x4 방 격자)
- `src/scene/core.js` — G 메서드 23개: constructor create create_reset create_fields create_keys create_stats …
- `src/scene/core_zone.js` — G 메서드 6개: nextZone mkSpr hudVis cineStart cineU revive
- `src/scene/core_save.js` — G 메서드 9개: saveG clearSave loadSave resumeAsk rsClose resume …
- `src/scene/core_upd.js` — G 메서드 14개: update upd upd_pre upd_input upd_move upd_world …
- `src/scene/player.js` — G 메서드 27개: v136Consume0 tox worm hurt kill bite …
- `src/scene/player_skill.js` — G 메서드 20개: atkU dshU dshFx dshBtn cryAtk slamF …
- `src/scene/player_jaw.js` — G 메서드 15개: pjBlade pjPix pjU dvUse dvU cdU …
- `src/scene/evolve.js` — G 메서드 35개: lvl xpn gainXp recalc lcost lmax …
- `src/scene/ui_help.js` — G 메서드 12개: bsOpen bsClose bsGo bsTap bsUp bsDraw …
- `src/scene/ui_ending.js` — G 메서드 15개: dimOpen fsBtn fsMsg lqInfo lqCol lqIcon …
- `src/scene/ui_title.js` — G 메서드 11개: ttlOpen ttlClose inMode tapPad askBox setOpen …
- `src/scene/hud.js` — G 메서드 7개: hud hud_bars hud_joy hud_molt hud_map hud_foes …
- `src/scene/dex_screen.js` — G 메서드 1개: dexOpen
- `src/scene/ending.js` — G 메서드 4개: ending endRift recEp recCard
- `src/scene/eco.js` — G 메서드 22개: ecoRekEat0 ecoDevour0 flee ecoBg ecoU ecoNear …
- `src/scene/eco_trait.js` — G 메서드 11개: v131U lmpHome frogHome ecoFuNear minSmall minBig …
- `src/scene/floor.js` — G 메서드 17개: bushU tunnel dirt gateU corMk corHit …
- `src/scene/floor_bg.js` — G 메서드 13개: v117Bg v117Frame v118Amb v134Room v134U v139U …
- `src/scene/art_fx.js` — G 메서드 5개: artExit artExitProg artCorKey artPillarKey artSwRoom
- `src/scene/monsters/common.js` — G 메서드 1개: foe
- `src/scene/monsters/kha.js` — G 메서드 17개: khaWalk khaSpot khaHide khaAI2 khaAI2_hide khaAI2_idle …
- `src/scene/monsters/rek.js` — G 메서드 3개: rekAI rkClod rkTrail
- `src/scene/monsters/gna.js` — G 메서드 1개: gnaAI
- `src/scene/monsters/lmp.js` — G 메서드 2개: lmpAI lmpBite
- `src/scene/monsters/vdl.js` — G 메서드 1개: vdlAI
- `src/scene/monsters/zone2.js` — G 메서드 19개: eshot eprjU spnAI spnLos lspAI qnAI …
- `src/scene/bosses/mid_common.js` — G 메서드 21개: bossStart emoTex mbBushNear mbLos mqStart mqRift …
- `src/scene/bosses/hcr.js` — G 메서드 22개: hcrAI hcrAI_crown hcrAI_jrain hcrAI_spinW hcrAI_spin hcrAI_scatter …
- `src/scene/bosses/gdk.js` — G 메서드 37개: gdkShardFly gdkTex gdkKb gdkAI gdkAI_idle gdkAI_bubW …
- `src/scene/bosses/gdk_bub.js` — G 메서드 27개: gdkBubTex gdkBubble gdkBubFire gdkBubPop gdkBubU gdkBubBite …
- `src/scene/bosses/obs.js` — G 메서드 19개: obsNTex obsNOff obsN2 obsN2_idle obsN2_spW obsN2_spiral …
- `src/scene/bosses/obs_gap.js` — G 메서드 13개: obsAI obsBeam obsClose obsTent obsWhip obsWhipW …
- `src/scene/bosses/sw.js` — G 메서드 35개: swTex swTex0 swCaps swInPalm swPalmPts swHitPalm …
- `src/scene/bosses/sw_palm.js` — G 메서드 15개: sw_press0 swPressNew sw_press sw_grab0 swGrabNew sw_grab …
- `src/scene/bosses/sw_late.js` — G 메서드 17개: swTrans swTransU swDie swDanger sw_ring30 sw_ring3 …
- `src/scene/bosses/sw_hand.js` — G 메서드 12개: sw_hand0 swHandLanes sw_hand swHandStart swHandTipsAt swHandStep …
- `src/sys/sound.js` — 소리 VPS: 외부 파일 없이 WebAudio로 합성(효과음·배경음·잔향·음량)
- `src/hooks/sound_link.js` — 훅 — 감싸는 메서드: bite, pprjU, slamF, orbShoot, kill, mbDie, hurt, dshFx, consume, feed, gulp, gainXp, moltDone, revive, fire, eshot, enter, mbEnter, swStart, end, ending, v141U
- `src/hooks/shake_setting.js` — 훅 — 감싸는 메서드: bsClose, create
- `src/hooks/hitstop_end.js` — 훅 — 감싸는 메서드: update, bite, hurt, end, ending, hstop
- `src/hooks/loading_fade.js` — 훅 — 감싸는 메서드: create
- `src/sys/pad.js` — 게임패드 VPPAD: 표준 배치를 키 입력으로 바꿔 넣음 · 진동
- `src/hooks/pad_buzz.js` — 훅 — 감싸는 메서드: hurt, kill, moltDone, end
- `src/hooks/easy_mode.js` — 훅 — 감싸는 메서드: recalc, end, recCard
- `src/sys/dex_store.js` — 생태 도감 VPDEX: 판이 끝나도 남는 기록(localStorage 'vp_dex')
- `src/hooks/eco_dex_hook.js` — 훅 — 감싸는 메서드: ecoNote, kill, enter
- `src/hooks/flee_hook.js` — 훅 — 감싸는 메서드: flee
- `src/core/main.js` — 부팅: Phaser.Game 만들기 · 화면 배율 감시

## 구조 한눈에

- 게임 결과물은 **`index.html` 한 파일**(배포용). 직접 고치지 않는다 → `src/`를 고치고 `python3 tools/build.py`.
- `src/order.txt`가 이어 붙이는 순서. `!class` ~ `!end` 사이 파일(`src/scene/**`)은 `class G extends Phaser.Scene { … }` 몸체 조각이다(메서드만).
- 장면은 클래스 `G` 하나(`GAME.scene.scenes[0]`). 몬스터·먹이는 일반 객체이고 `this.cur`(지금 방)의 `en`(몬스터)·`food`(먹이) 배열에 있다.
- 몬스터 종류는 `m.k`(낫그늘만 `k` 없음). 매 프레임 `foe()`가 `this[m.k + 'AI'](m, dt, p)`를 부른다 → **AI 메서드 이름 = 종류 키 + `AI`**.
- 그림은 `assets/<묶음>/<키>.png`. 코드에서는 `'asset:<묶음>/<키>.png'`, 빌드 때 data URI로 들어간다.
- 훅(`src/hooks/`)은 클래스 정의 뒤에 `G.prototype` 메서드를 감싼다(소리·도감·패드 등). **순서가 중요**하므로 `order.txt` 순서를 바꾸지 않는다.
- 같은 이름의 메서드를 두 곳에 만들면 빌드가 멈춘다(`tools/dupcheck.py`).

## 명령

| 하는 일 | 명령 |
|---|---|
| 빌드 | `python3 tools/build.py` (버전 올리기: `--ver v154`) |
| 배포용 빌드 | `python3 tools/build.py --min` → `dist/index.html`(공개할 때만) |
| 표준 시험 | `tools/test/run.sh` (빌드 + 방 훑기 + 흐름 p/c/v, `ECO=1`이면 생태 10분) |
| 봇 전체 플레이 | `ASSIST=1 node tools/test/fullx.js 태그 p 2 1501 0` → `$OUT/rounds/태그/*.json` |
| 생태 시뮬레이션 | `node tools/test/ecosim.js index.html 시드 구역 분` |
| 장면 녹화 예시 | `tools/test/scenes/*.js` (기록은 `$OUT`, 기본 `/tmp/vp-test`) |
| 메서드 겹침 | `python3 tools/dupcheck.py` |
| 이 지도 | `python3 tools/codemap.py` |

## 몬스터

공통 필드: `x,y` 위치 · `spr` 스프라이트 · `hp/mh` 체력 · `on` 살아 있음 · `st` 상태 · `tm` 상태 남은 시간 · `cd` 공격 대기 · `lv` 레벨 · `df` 난이도 배율 · `prey` 노리는 먹이.
생태 필드: `hg` 배부름(0~100, 먹으면 오름 · 40 아래 배고파 사냥 · 70 이상 배불러 덜 쫓음) · `hid` 숨음(낫그늘) · `rest` 땅울음이 스스로 올라와 쉬는 중 · `dg` 산호충이 먹이를 소화하는 남은 시간 · `heal` 회복 중.

| 키 `m.k` | 이름 | AI 메서드 | 상태값 `m.st` (AI 안에서 쓰는 것) |
|---|---|---|---|
| `(없음)` | 낫그늘 | `khaAI2` (`src/scene/monsters/kha.js`) | ambush chase hide sting threat |
| `rek` | 땅울음 | `rekAI` (`src/scene/monsters/rek.js`) | dig under up warn |
| `gna` | 제르사이 유생 | `gnaAI` (`src/scene/monsters/gna.js`) | curl eat hide idle |
| `lmp` | 공허 칠성장어 | `lmpAI` (`src/scene/monsters/lmp.js`) | dart flee prey swim |
| `vdl` | 공허체(작은 공허) | `vdlAI` (`src/scene/monsters/vdl.js`) | dive orbit |
| `spn` | 산호충(2구역) | `spnAI` (`src/scene/monsters/zone2.js`) | hide out stun |
| `lsp` | 빛 포자(2구역) | `lspAI` (`src/scene/monsters/zone2.js`) | — |
| `qn` | 산호 여왕(2구역) | `qnAI` (`src/scene/monsters/zone2.js`) | bite cast fight idle qeat |
| `wd` | 감시자(2구역) | `wdAI` (`src/scene/monsters/zone2.js`) | charge cool fire idle pchg phunt tail track |
| `hcr` | 중간 보스 · 허기의 왕관(포식) | `hcrAI` (`src/scene/bosses/hcr.js`) | aim clamp fallW go hold inhale inhaleW intro jrain land lunge rSky rUp rest ring scatter sky spin up |
| `gdk` | 중간 보스 · 정동 집게왕(갑각) | `gdkAI` (`src/scene/bosses/gdk.js`) | call ch chW held idle intro plW ret rip roll sl slW stun swW thW |
| `obs` | 중간 보스 · 틈 너머의 관찰자 → 공허 앵무조개(공허) | `obsAI` (`src/scene/bosses/obs_gap.js`) | back intro pulled sweep sweepW watch |
| `sw` | 최종 보스 · 한 몸의 무리 | `swAI` (`src/scene/bosses/sw.js`) | dead expose idle intro sk trans |

## 생태

- `ECO`(생물 이름) · `ECOW`(먹이 관계 `[먹는 쪽, 먹히는 쪽]` 22개) · `ECON`(관계 수) — `src/eco/data.js`.
  먹이 키: `fl` 개구리 · `fs` 진드기 · `fc` 결정 · `fu` 균사 · `h` 사체. 몬스터 키는 위 표.
- 화면 안: `ecoLive`(살아 있는 방의 사냥·번식) · `ecoRot`(사체가 썩음) · `ecoRemain`(죽은 개체가 사체로 남음) · `ecoNote`(관계를 처음 봤을 때 알림·도감 기록).
- 화면 밖: `ecoSimRoom(a, dt)` — 플레이어가 없는 방을 숫자로만 굴림(개체 수·먹고 먹힘).
- 판 끝: `ecoRecap`(이번 판에 본 관계 요약). 도감은 `VPDEX`(`src/sys/dex_store.js`, localStorage `vp_dex`) · 화면 `dexOpen`.

## 전역 · 저장

| 이름 | 뜻 | 파일 |
|---|---|---|
| `C` | 수치 설정(플레이어·몬스터별 `C.E` `C.R` `C.G` `C.LM` …) | `src/core/config.js` |
| `MON(k)` | 몬스터 종류 → 수치 묶음 | `src/core/config.js` |
| `LN` `LCS` `LK` `LCOST` `LMAX` `ND` | 계통(포식 p·갑각 c·공허 v) 이름·색·비용·노드 설명 | `src/core/config.js` |
| `VPS` | 소리(WebAudio 합성 효과음·배경음·음량) | `src/sys/sound.js` |
| `VPPAD` | 게임패드 → 키 입력 · 진동 | `src/sys/pad.js` |
| `VPDEX` | 생태 도감 기록 | `src/sys/dex_store.js` |
| `GAME` | Phaser.Game (`GAME.scene.scenes[0]`이 장면 G) | `src/core/main.js` |
| `VP_VER` | 버전 문자열(`<title>`과 함께 build.py가 맞춤) | `src/boot.js` |
| `vpErr(e, where)` | 오류 보고(화면 상자 + `vp_err`) | `src/boot.js` |

localStorage 키(이름을 바꾸면 플레이어 기록이 사라진다): `vp_dex` · `vp_diff` · `vp_err` · `vp_q` · `vp_rec` · `vp_save` · `vp_seen` · `vp_snd`

시험용 창 변수(페이지 init에서 설정): `__vpZ`(렌더 배율 고정) · `__vpNoSave`(저장 안 함) · `__vpNoTitle`(제목 건너뜀) · `__vpNoTree`(진화 나무 안 띄움) · `__vpCodeQ`(코드 플레이 예약) · `__vpNoAim`(조준 보조 끔) · `__vpW`/`__vpBg`(몸 음영·배경 시안 고르기).

## 파일별 목록

### `src/boot.js` (첫 `<script>`, Phaser보다 먼저)

멈춤 대책·오류 보고·전체 화면·렌더 배율.

### `src/core/config.js`

설정 수치(C), 공용 상수·작은 함수, 계통·스킬 표(LN·ND …)

`C` · `SCS` · `FF` · `ST` · `rnd` · `CRM` · `CRP` · `STLP` · `C3CD` · `SW_HPM` · `DSHCD` · `CRR` · `MBQ` · `TR` · `V117W` · `FLV` · `FLV2` · `vpSeen` · `LN` · `gid` · `MON` · `SHP`

### `src/eco/data.js`

생태 먹이 관계: ECO(생물 이름) · ECOW(먹는 쪽 > 먹히는 쪽) · ECON(관계 수)

`ECO` · `ECOW`

### `src/assets/images.js`

그림(PNG)을 불러오는 표. 'asset:경로'는 빌드할 때 assets/ 의 PNG가 data URI로 들어간다

### `src/assets/images_art.js`

[아트팀] 출구 고리·산호 변형·결정 기둥 그림 (tools/art/gen_art_assets.py 가 assets/art/ 에 만든다)

### `src/gfx/v117_worm.js`

v117 플레이어 몸 음영·배경 노이즈 도우미

`v117h` · `v117n` · `v117f` · `V117BAY` · `V117PAL` · `v117Worm`

### `src/gfx/textures.js`

버전별 그림 묶음을 Phaser 텍스처로 올리는 함수(vNNNTex) · 진드기 등짐 · 광물 밑동

`v120Tex` · `v123Tex` · `v124Tex` · `v125Tex` · `v126Tex` · `v127Tex` · `v128Tex` · `v131Tex` · `v135Tex` · `v136Carry` · `v136Tex` · `v137Carry` · `v137Tex` · `v139Tex` · `v141Foot` · `v116Tex`

### `src/gfx/art_tex.js`

[아트팀] 새 그림을 게임 텍스처로 등록 — 기존 키는 건드리지 않고 새 키만 더한다

`artTex` · `artKey`

### `src/gfx/eco_bg.js`

방 이름에 맞는 바닥 장식(400x180 캔버스를 2배로)

`ECOBG`

### `src/gfx/skin.js`

진화 계통별 몸 모양 텍스처

`skBlade` · `skCry` · `skinTex` · `skinTex0`

### `src/gfx/make_all.js`

임시 픽셀 이미지 생성: disc · tex · worm · makeAll(부팅 때 텍스처 전부)

`disc` · `tex` · `worm` · `makeAll`

### `src/gfx/zone2.js`

2구역 텍스처

`z2Tex`

### `src/level/shapes.js`

웅덩이·바위 모양 도우미(inL · pbox · poolTex · rockTex)

`rockTex` · `inL` · `pbox` · `poolTex`

### `src/level/gen.js`

구역 생성(4x4 방 격자)

`gen`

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

### `src/scene/eco.js` — G 메서드 22개

- `ecoRekEat0(m, q)` — 땅울음 먹기 기본 처리
- `ecoDevour0(m, f)` — 낫그늘이 먹이를 먹음(배고픔 회복)
- `flee(f, dt, p)` — v126 모션: 먹이 움직임(flee) — 작은 먹이(s)는 애벌레처럼 접었다 펴며 전진, 큰 먹이(l, 개구리)는 앉았다 웅크려 뜀 [훅: flee_hook]
- `ecoBg(a)` — 방 종류마다 바닥 위에 한 겹(깊이 0.3, 바위·연못 아래) — 둥지 이끼 · 번식지 알 · 광맥 결정 줄기 · 독 늪 진흙 · 소용돌이 물살 · 포식자 둥지 뼈와 발톱 자국 · 암흑 발광 균 · 산호 숲 모래와 산호 조각 · 감시탑 무너진 돌바닥
- `ecoU(dt)` — 먹고 먹히는 관계는 ECO 표(위)에 있다. 화면 안: 몬스터 AI가 직접 사냥·분해 / 화면 밖(다른 방): 3초마다 ecoSimRoom이 같은 관계로 돌아간다.
- `ecoNear(x, y, ts, r)` — 가까운 먹이(종류 지정) 찾기
- `ecoMite(f, r)` — 가까운 진드기 찾기
- `ecoKey(f)` — 개체의 생태 키(kha·fl·fs·fc·h·몬스터 k)
- `ecoEatFood(m, f, pk)` — 화면 안에서 누가 먹이를 먹음 (먹이는 사라지고 먹은 쪽으로 빨려 듦)
- `ecoKill(q)` — 몬스터가 몬스터를 잡아먹음 (경험치 없음, 그림·마디 정리)
- `ecoRemTex(q)` — 먹고 남은 찌꺼기(사체): 개구리·칠성장어·유생을 먹으면 35% 확률로 남음 → 균사가 분해 → 진드기
- `ecoRemain(a, q, onS)` — 죽은 개체가 사체(h)로 남을지 정하고 남기기
- `devour(m, f)` — 사냥 성공: 먹이/몬스터를 먹고 기록
- `rekEat(m, q)` — 땅울음이 먹이를 먹음
- `ecoFu(f, t)` — 사체: 6초 뒤부터 공허 균사가 자라 덮고(버섯), 45초가 되면 분해되어 진드기가 생긴다
- `ecoRot(f)` — 사체가 썩어 사라짐(균사 성장)
- `ecoLive(a)` — 이 방(화면 안): 결정이 다시 자라고, 소용돌이에서 칠성장어가, 바위틈에서 유생이 다시 나온다
- `ecoBorn(x, y, t)` — 새 개체가 태어나는 연출
- `ecoBase(a)` — 방의 처음 개체 수 기억
- `ecoSimRoom(a, dt)` — 다른 방(화면 밖): 같은 먹이 관계를 3초마다 확률로 계산. 그 방에 들어가면 결과(줄어든 개구리, 배부른 낫그늘, 분해된 사체, 새 진드기)가 보인다
- `ecoNote(p, q, x, y)` — 관찰 기록: 화면 안에서 처음 본 먹이 관계마다 한 번 알려 줌 (생태 관찰 n/N) [훅: eco_dex_hook]
- `ecoRecap(a)` — 다시 들어온 방: 자리를 비운 사이 그 방에서 일어난 일(화면 밖 생태) 한 줄 요약

### `src/scene/eco_trait.js` — G 메서드 11개

- `v131U(dt)` — v131 생태 특성 (매 프레임)
- `lmpHome(m)` — 칠성장어의 집 = 소용돌이 쪽 각도
- `frogHome(f)` — 개구리: 먹을 진드기가 없으면 연못 쪽으로 돌아간다(멀리 있을 때)
- `ecoFuNear(f)` — 진드기: 균사가 덮은 사체 쪽으로 모여 갉는다
- `minSmall(x, y, g, i, r)` — 작은 광물 그리기
- `minBig(x, y, g)` — 큰 광물(2×2) 그리기
- `minBase(x, y, s, sd)` — 광물마다 seed로 정해짐: 그림자 모양(비뚤게 겹친 타원) · 균열 종류 4가지(사방/한 줄로 길게/거미줄/짧게 몇 개) · 맥 색(청록/연보라)·밝기·굵기 · 부스러기·흙 얼룩
- `minVein(x, y, n, len, sd)` — 광맥 줄무늬 그리기
- `v136Pick(f)` — 결정 조각(무기물) · 공명 조각(공허 정수) · 이끼 덩이(유기물) · 균사 버섯(체력) · 돌멩이(아무것도 아님). 먹으면 그만큼 더 얻는다
- `v136U(dt)` — 진드기 그림자·등짐(광물 조각) 줍기·떨어뜨리기
- `v136Got(f, nm)` — 진드기가 조각을 주웠을 때 연출

### `src/scene/floor.js` — G 메서드 17개

- `bushU(dt, inB)` — 포자 풀숲 잎 흔들림·숨음 표시
- `tunnel(dt)` — 방 사이 이동(굴·균열·소용돌이) 연출
- `dirt(x, y, c = 0x6a5a7a)` — 흙 알갱이 튀는 연출
- `gateU(t, p)` — 출구 문 깜박임
- `corMk(o, grow)` — 산호: 물어서 부수고(3번), 부서지면 25초 뒤 다시 자람 · 처음 부술 때만 가끔 공허 정수
- `corHit(o, n)` — 산호에 피해
- `corBrk(o, q)` — 산호 부서짐(시간 지나 다시 자람)
- `corU()` — 산호 다시 자라기·임시 산호 정리
- `vtxBeat(t)` — 두근-두근 맥박 (1.5초마다 두 번). 해류 위의 점은 소용돌이까지 남은 길이만큼 늦게 → 맥박이 바깥에서 안으로 흐른다
- `vtxC(a)` — 소용돌이 중심
- `vtxLanes(a)` — 소용돌이로 모이는 해류 길
- `vtxTex()` — 소용돌이 그림: 가장자리 밝은 보라 → 안쪽으로 갈수록 어둡게, 나선 팔, 가운데 까만 구멍 + 청록 테두리
- `vtxTex0()` — 소용돌이 텍스처 만들기
- `vtxMk(a)` — 소용돌이 방 만들기
- `vtxOut(x, y)` — 이웃 방 쪽 출구: 작은 소용돌이
- `flowAt(x, y)` — 좌표의 물살 방향(소용돌이·끌어당김)
- `swirl(dt)` — 매 프레임 (소용돌이 방에서만): 맥박 · 섬모 · 가끔 뜨는 눈 · 빛 알갱이 · 먹이 삼키기 · 칠성장어가 기어 나옴

### `src/scene/floor_bg.js` — G 메서드 13개

- `v117Bg()` — v117 배경: 방 한 장짜리 바닥 + 울퉁불퉁한 동굴 벽 (3안)
- `v117Frame(a)` — 방 테두리(바위 틀) 그리기
- `v118Amb(a)` — v118 구역별 분위기: 1구역 밝은 수정 동굴(빛줄기·먼지) / 2구역 공허가 스며듦(보라 티끌·짙은 어둠) / 3구역 공허
- `v134Room(a)` — ② 처음 들어간 방: 방 이름 밑에 사는 것 한 줄  ③ 먹이·사체·결정에 처음 다가가면 한 번 설명
- `v134U(dt)` — 처음 보는 먹이·지형에 짧은 안내 글자(0.25초마다 확인, 한 번씩만)
- `v139U()` — 몬스터 그림자 정리
- `wTip(x, y, txt, col, re, tg, dy)` — 물체 위 첫 설명 글(먹이·사체·등짐): 한 번에 하나만, 화면 안쪽 8px 안(오른쪽 아래 터치 버튼 자리는 피함), 대상을 따라감
- `wTipX()` — 물체 위 첫 설명 글을 바로 지움(새 안내·떠오르는 글이 나올 때). 1.5초도 못 보였으면 나중에 다시 띄울 수 있게 되돌림
- `flPlace(t)` — 떠오르는 글을 화면 안쪽 8px 안에 두고, 이미 떠 있는 글과 겹치면 위로 한 줄씩 비켜 놓음(최대 4번). 비킨 높이를 돌려줌
- `flBusy(ms, x, y)` — 떠오르는 글(경험치·피해 수치 등)이 나오는 동안 첫 설명을 미루고, 가까이 떠 있던 설명은 지움
- `v117Floor()` — 바닥 텍스처 만들기(구역·배경 종류별)
- `v141U(dt)` — v141 동굴 분위기: 천장에서 물방울 [훅: sound_link]
- `bushMk(a)` — v152: 포자 풀숲 — 네모 점선 대신 불규칙한 포자 테두리, 바깥 모서리 둥글게, 잎 실루엣 들쭉날쭉

### `src/scene/art_fx.js` — G 메서드 5개

- `artExit(pt)` — [아트팀] 출구 고리: 머무는 시간(0~1)만큼 시계 방향으로 금빛이 차오른다 — 그림이 없으면 아무것도 안 한다
- `artExitProg(t)` — 출구에 머무는 동안 고리 그림을 바꾼다(8단계)
- `artCorKey(o)` — 산호 그림: 칸마다 정해진 변형(같은 자리는 늘 같은 모양) — 충돌은 그대로
- `artPillarKey(i)` — 결정 기둥 그림(온전한 것 두 가지 중 하나)
- `artSwRoom()` — [R15] 최종 보스 방 생명감: 끊긴 바위 8 · 공허 틈 웅덩이 3 · 가장자리 해파리 알갱이 4 (depth 0.6~0.8 — 텔레그래프 1.5·보스·플레이어 아래). 가운데 띠는 비움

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

### `src/sys/sound.js`

소리 VPS: 외부 파일 없이 WebAudio로 합성(효과음·배경음·잔향·음량)

`VPS`

### `src/hooks/sound_link.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: bite, pprjU, slamF, orbShoot, kill, mbDie, hurt, dshFx, consume, feed, gulp, gainXp, moltDone, revive, fire, eshot, enter, mbEnter, swStart, end, ending, v141U

### `src/hooks/shake_setting.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: bsClose, create

### `src/hooks/hitstop_end.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: update, bite, hurt, end, ending, hstop

### `src/hooks/loading_fade.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: create

### `src/sys/pad.js`

게임패드 VPPAD: 표준 배치를 키 입력으로 바꿔 넣음 · 진동

`VPPAD`

### `src/hooks/pad_buzz.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: hurt, kill, moltDone, end

### `src/hooks/easy_mode.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: recalc, end, recCard

### `src/sys/dex_store.js`

생태 도감 VPDEX: 판이 끝나도 남는 기록(localStorage 'vp_dex')

`VPDEX`

### `src/hooks/eco_dex_hook.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: ecoNote, kill, enter

### `src/hooks/flee_hook.js`

[훅] G.prototype 메서드를 감싸거나(원래 함수를 부르고 앞뒤에 덧붙임) 새로 붙인다: flee

### `src/core/main.js`

부팅: Phaser.Game 만들기 · 화면 배율 감시

---
G 메서드 529개 · 설명 없는 메서드 0개
