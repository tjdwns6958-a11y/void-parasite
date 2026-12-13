# 코드 지도 — 소리·패드·도감·훅·시작

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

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
