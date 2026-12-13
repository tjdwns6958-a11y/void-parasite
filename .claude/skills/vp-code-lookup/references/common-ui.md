# 공용 UI 도구 (v154·v155에서 생김 — 새 UI에 쓸 것)

| 이름 | 파일 | 쓰임 |
|---|---|---|
| `tapPad(o, h=40, w=0)` | `src/scene/ui_title.js` | 버튼 모양은 그대로, 누르는 범위만 최소 40px로. 글자를 바꾼 뒤엔 다시 부를 것 |
| `askBox(dep, 질문, 설명, 예, 아니오, onYes, onNo, yesPri)` | `src/scene/ui_title.js` | 되돌릴 수 없는 동작 전 확인 창. Enter=예 · Esc=아니오 · 뜬 지 0.25초 안의 Enter 무시 · `yesPri=0`이면 '예'가 위험 스타일. 떠 있는 동안 `this.askO`, 닫힌 시각 `this.askT` |
| `wTip(x, y, 글, 색, re, 대상, dy)` · `wTipX` · `flBusy` · `flPlace` | `src/scene/floor_bg.js` | 물체 위 첫 설명 글(한 번에 하나, 화면 안쪽 8px, 오른쪽 아래 터치 버튼 자리 피함, 대상을 따라감) · 떠오르는 글끼리 겹치지 않게 비켜 놓기 |
| `ST()` 최소 12px | `src/core/config.js` | 12px보다 작은 글자는 만들지 않는다. 흐린 글은 `#a39bbd`(4.5:1 이상), 더 흐린 글은 `#958cb2` |
| `this.znT` | `src/scene/core_zone.js` `nextZone` | 구역 소개 띠가 떠 있는 동안: 생태 관찰을 기록하지 않음, 화면 위 관찰 줄 미룸 |
| `inMode()` · `window.__vpIn` | `src/scene/ui_title.js` · `src/boot.js` | 마지막 입력 방식 'kb'·'touch'·'pad'. 조작 안내 글은 `{touch:…, pad:…, kb:…}[this.inMode()]`로. `device.input.touch`로 고르지 말 것 |
| `window.__vpDev` | 일시정지 | 개발용 '⌨ 코드'(보스 바로 플레이) 단추는 이 값이 있을 때만 |
