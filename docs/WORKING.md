# 지금 작업 중인 대화

`index.html`을 고치는 구현은 한 번에 한 대화만 한다(`CLAUDE.md` '여러 대화가 동시에 작업할 때').
구현을 시작할 때 아래 표에 한 줄을 적어 바로 커밋·push하고, PR이 머지되면 지운다.

| 대화 주제 | 브랜치 | 예약 버전 | 건드리는 메서드·영역 | 시작 |
|---|---|---|---|---|
| 아트 적용: 출구 금색 고리(R10)·산호 변형(R13)·결정 기둥(R14) | `art/r10-r13-r14` | (올리지 않음 — 머지 때 구현 대화가 번호 부여) | 새 파일 `src/scene/art_fx.js`·`src/gfx/art_tex.js`·`src/assets/images_art.js`, core.js 출구·hud.js·ui_title.js 출구 색, floor.js `corMk`, gdk.js·mid_common.js 기둥 그림 | 2026-12-01 |

## 구현하지 않는 대화 (점검·시안·문서만)
- 아트 디렉터 대화 — `docs/art/` 문서·그림만 고침. 인계서 `docs/art/IMPL_HANDOFF.md`.
