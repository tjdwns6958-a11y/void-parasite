# 코드 지도 (CODEMAP)

> 이 파일은 `python3 tools/codemap.py`가 만든다. 손으로 고치지 말고 소스 주석을 고친 뒤 다시 돌린다.
> **이 파일은 색인이다.** 메서드 목록은 영역별 `docs/codemap/<영역>.md` — 찾을 때 `grep -rn "이름" docs/codemap/`(통째로 읽지 않는다).
> 메서드 설명 = 소스에서 메서드 바로 위 `// 한 줄 설명`. `[훅: 파일]` = `src/hooks/`의 그 파일이 이 메서드를 감싼다(동작이 메서드 본문 밖에서 더해짐).

## 파일 색인 (한 줄씩 · 메서드 목록은 `docs/codemap/<영역>.md`)

- `src/boot.js` → base — 멈춤 대책·오류 보고·전체 화면·렌더 배율
- `src/core/config.js` → base — 설정 수치(C), 공용 상수·작은 함수, 계통·스킬 표(LN·ND …)
- `src/eco/data.js` → base — 생태 먹이 관계: ECO(생물 이름) · ECOW(먹는 쪽 > 먹히는 쪽) · ECON(관계 수)
- `src/assets/images.js` → base — 그림(PNG)을 불러오는 표. 'asset:경로'는 빌드할 때 assets/ 의 PNG가 data URI로 들어간다
- `src/assets/images_art.js` → base — [아트팀] 출구 고리·산호 변형·결정 기둥 그림 (tools/art/gen_art_assets.py 가 assets/art/ 에 만든다)
- `src/gfx/v117_worm.js` → base — v117 플레이어 몸 음영·배경 노이즈 도우미
- `src/gfx/textures.js` → base — 버전별 그림 묶음을 Phaser 텍스처로 올리는 함수(vNNNTex) · 진드기 등짐 · 광물 밑동
- `src/gfx/art_tex.js` → base — [아트팀] 새 그림을 게임 텍스처로 등록 — 기존 키는 건드리지 않고 새 키만 더한다
- `src/gfx/eco_bg.js` → base — 방 이름에 맞는 바닥 장식(400x180 캔버스를 2배로)
- `src/gfx/skin.js` → base — 진화 계통별 몸 모양 텍스처
- `src/gfx/make_all.js` → base — 임시 픽셀 이미지 생성: disc · tex · worm · makeAll(부팅 때 텍스처 전부)
- `src/gfx/zone2.js` → base — 2구역 텍스처
- `src/level/shapes.js` → base — 웅덩이·바위 모양 도우미(inL · pbox · poolTex · rockTex)
- `src/level/gen.js` → base — 구역 생성(4x4 방 격자)
- `src/scene/core.js` → scene_play — G 메서드 23개: constructor create create_reset create_fields create_keys create_stats …
- `src/scene/core_zone.js` → scene_play — G 메서드 6개: nextZone mkSpr hudVis cineStart cineU revive
- `src/scene/core_save.js` → scene_play — G 메서드 9개: saveG clearSave loadSave resumeAsk rsClose resume …
- `src/scene/core_upd.js` → scene_play — G 메서드 14개: update upd upd_pre upd_input upd_move upd_world …
- `src/scene/player.js` → scene_play — G 메서드 27개: v136Consume0 tox worm hurt kill bite …
- `src/scene/player_skill.js` → scene_play — G 메서드 20개: atkU dshU dshFx dshBtn cryAtk slamF …
- `src/scene/player_jaw.js` → scene_play — G 메서드 15개: pjBlade pjPix pjU dvUse dvU cdU …
- `src/scene/evolve.js` → scene_play — G 메서드 35개: lvl xpn gainXp recalc lcost lmax …
- `src/scene/ui_help.js` → scene_ui — G 메서드 12개: bsOpen bsClose bsGo bsTap bsUp bsDraw …
- `src/scene/ui_ending.js` → scene_ui — G 메서드 15개: dimOpen fsBtn fsMsg lqInfo lqCol lqIcon …
- `src/scene/ui_title.js` → scene_ui — G 메서드 11개: ttlOpen ttlClose inMode tapPad askBox setOpen …
- `src/scene/hud.js` → scene_ui — G 메서드 7개: hud hud_bars hud_joy hud_molt hud_map hud_foes …
- `src/scene/dex_screen.js` → scene_ui — G 메서드 1개: dexOpen
- `src/scene/ending.js` → scene_ui — G 메서드 4개: ending endRift recEp recCard
- `src/scene/eco.js` → scene_world — G 메서드 22개: ecoRekEat0 ecoDevour0 flee ecoBg ecoU ecoNear …
- `src/scene/eco_trait.js` → scene_world — G 메서드 11개: v131U lmpHome frogHome ecoFuNear minSmall minBig …
- `src/scene/floor.js` → scene_world — G 메서드 17개: bushU tunnel dirt gateU corMk corHit …
- `src/scene/floor_bg.js` → scene_world — G 메서드 13개: v117Bg v117Frame v118Amb v134Room v134U v139U …
- `src/scene/art_fx.js` → scene_world — G 메서드 5개: artExit artExitProg artCorKey artPillarKey artSwRoom
- `src/scene/monsters/common.js` → monsters — G 메서드 1개: foe
- `src/scene/monsters/kha.js` → monsters — G 메서드 17개: khaWalk khaSpot khaHide khaAI2 khaAI2_hide khaAI2_idle …
- `src/scene/monsters/rek.js` → monsters — G 메서드 3개: rekAI rkClod rkTrail
- `src/scene/monsters/gna.js` → monsters — G 메서드 1개: gnaAI
- `src/scene/monsters/lmp.js` → monsters — G 메서드 2개: lmpAI lmpBite
- `src/scene/monsters/vdl.js` → monsters — G 메서드 1개: vdlAI
- `src/scene/monsters/zone2.js` → monsters — G 메서드 19개: eshot eprjU spnAI spnLos lspAI qnAI …
- `src/scene/bosses/mid_common.js` → bosses — G 메서드 21개: bossStart emoTex mbBushNear mbLos mqStart mqRift …
- `src/scene/bosses/hcr.js` → bosses — G 메서드 22개: hcrAI hcrAI_crown hcrAI_jrain hcrAI_spinW hcrAI_spin hcrAI_scatter …
- `src/scene/bosses/gdk.js` → bosses — G 메서드 37개: gdkShardFly gdkTex gdkKb gdkAI gdkAI_idle gdkAI_bubW …
- `src/scene/bosses/gdk_bub.js` → bosses — G 메서드 27개: gdkBubTex gdkBubble gdkBubFire gdkBubPop gdkBubU gdkBubBite …
- `src/scene/bosses/obs.js` → bosses — G 메서드 19개: obsNTex obsNOff obsN2 obsN2_idle obsN2_spW obsN2_spiral …
- `src/scene/bosses/obs_gap.js` → bosses — G 메서드 13개: obsAI obsBeam obsClose obsTent obsWhip obsWhipW …
- `src/scene/bosses/sw.js` → bosses — G 메서드 35개: swTex swTex0 swCaps swInPalm swPalmPts swHitPalm …
- `src/scene/bosses/sw_palm.js` → bosses — G 메서드 15개: sw_press0 swPressNew sw_press sw_grab0 swGrabNew sw_grab …
- `src/scene/bosses/sw_late.js` → bosses — G 메서드 17개: swTrans swTransU swDie swDanger sw_ring30 sw_ring3 …
- `src/scene/bosses/sw_hand.js` → bosses — G 메서드 12개: sw_hand0 swHandLanes sw_hand swHandStart swHandTipsAt swHandStep …
- `src/sys/sound.js` → sys_hooks — 소리 VPS: 외부 파일 없이 WebAudio로 합성(효과음·배경음·잔향·음량)
- `src/hooks/sound_link.js` → sys_hooks — 훅 — 감싸는 메서드: bite, pprjU, slamF, orbShoot, kill, mbDie, hurt, dshFx, consume, feed, gulp, gainXp, moltDone, revive, fire, eshot, enter, mbEnter, swStart, end, ending, v141U
- `src/hooks/shake_setting.js` → sys_hooks — 훅 — 감싸는 메서드: bsClose, create
- `src/hooks/hitstop_end.js` → sys_hooks — 훅 — 감싸는 메서드: update, bite, hurt, end, ending, hstop
- `src/hooks/loading_fade.js` → sys_hooks — 훅 — 감싸는 메서드: create
- `src/sys/pad.js` → sys_hooks — 게임패드 VPPAD: 표준 배치를 키 입력으로 바꿔 넣음 · 진동
- `src/hooks/pad_buzz.js` → sys_hooks — 훅 — 감싸는 메서드: hurt, kill, moltDone, end
- `src/hooks/easy_mode.js` → sys_hooks — 훅 — 감싸는 메서드: recalc, end, recCard
- `src/sys/dex_store.js` → sys_hooks — 생태 도감 VPDEX: 판이 끝나도 남는 기록(localStorage 'vp_dex')
- `src/hooks/eco_dex_hook.js` → sys_hooks — 훅 — 감싸는 메서드: ecoNote, kill, enter
- `src/hooks/flee_hook.js` → sys_hooks — 훅 — 감싸는 메서드: flee
- `src/core/main.js` → sys_hooks — 부팅: Phaser.Game 만들기 · 화면 배율 감시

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

## 영역 파일

- `docs/codemap/scene_play.md` — 장면 — 핵심·플레이어·진화
- `docs/codemap/scene_ui.md` — 장면 — 화면·HUD·엔딩
- `docs/codemap/scene_world.md` — 장면 — 생태·바닥·연출
- `docs/codemap/monsters.md` — 일반 몬스터 AI
- `docs/codemap/bosses.md` — 중간·최종 보스
- `docs/codemap/sys_hooks.md` — 소리·패드·도감·훅·시작
- `docs/codemap/base.md` — 설정·생태 데이터·그림·텍스처·구역 생성

---
G 메서드 529개 · 설명 없는 메서드 0개
