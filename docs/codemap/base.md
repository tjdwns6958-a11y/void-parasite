# 코드 지도 — 설정·생태 데이터·그림·텍스처·구역 생성

> `python3 tools/codemap.py`가 만든다. 손으로 고치지 않는다. 색인은 `docs/CODEMAP.md`.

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
