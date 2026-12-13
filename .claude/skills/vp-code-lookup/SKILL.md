---
name: vp-code-lookup
description: 공허 기생충 메서드·파일·몬스터 AI·전역·공용 UI 도구를 찾을 때 — 코드 지도 grep 법
---

# 코드 찾기

**코드 지도는 통째로 읽지 않는다.** 필요한 줄만 grep.

| 찾는 것 | 방법 |
|---|---|
| 메서드가 어느 파일·무슨 일 | `grep -rn "이름" docs/codemap/` |
| 파일이 어느 영역 | `grep -n "src/파일" docs/CODEMAP.md` (색인, 약 14KB) |
| 몬스터 AI·상태값 | `docs/CODEMAP.md` '몬스터' 표 (`grep -n -A16 "^## 몬스터" docs/CODEMAP.md`) |
| 전역(C·MON·VPS…)·localStorage 키·시험용 창 변수 | `grep -n -A20 "^## 전역" docs/CODEMAP.md` |
| 새 UI에 쓸 공용 도구 | `references/common-ui.md` (새 UI를 만들 때는 꼭) |
| 메서드 본문 | 지도에서 파일을 찾은 뒤 그 `src/` 파일에서 `grep -n "^  이름("` |

영역 파일: `scene_play`(핵심·플레이어·진화) · `scene_ui`(화면·HUD·엔딩) · `scene_world`(생태·바닥·연출) · `monsters` · `bosses` · `sys_hooks`(소리·패드·도감·훅) · `base`(설정·데이터·그림·구역 생성).

## 구조 요점
```
src/index.template.html   HTML·CSS 틀
src/boot.js               첫 <script>: 오류 보고·감시견·전체 화면·렌더 배율
src/order.txt             이어 붙이는 순서 ('!class' ~ '!end' = class G 몸체)
src/core/ eco/ gfx/ level/  설정 C · 먹이 관계 ECO/ECOW · 텍스처 · 구역 생성 gen
src/scene/                장면 G의 메서드(영역별). monsters/ = 일반 몬스터 AI, bosses/ = 중간·최종 보스
src/sys/                  VPS(소리) · VPPAD(패드) · VPDEX(도감)
src/hooks/                G.prototype 감싸기(소리·끝 화면·패드·도감…) — 순서 중요
assets/<묶음>/<키>.png     그림. 코드에서는 'asset:<묶음>/<키>.png'
tools/                    build.py · dupcheck.py · codemap.py · tasks.py · audit.py · test/ · art/ · v116_sdf/(그림 시안 렌더러)
archive/                  옛 패치(dev/vNNN)·일회성 스크립트·옛 DEVLOG·옛 HANDOFF
```
- 몬스터 AI는 `this[m.k + 'AI']` 이름 규칙(낫그늘만 `khaAI2`).
- **메서드 하나 = 한 곳.** 같은 이름이 두 곳에 있으면 빌드가 멈춘다(예전엔 뒤 정의가 앞을 조용히 덮었음).
- 지금 나오는 보스: 중간 보스 `hcr`(포식)·`gdk`(갑각)·`obs`(공허), 최종 `sw`. 옛 보스(em·rw·atl·kzb·rkb·qnb·wdb)는 만들어지지 않는다.
- 아트 디렉터는 게임 코드를 읽고 풀지 않는다 — 이 스킬은 구현·PM용.
