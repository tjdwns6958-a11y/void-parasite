---
name: vp-merge-release
description: 공허 기생충 커밋·PR·머지, 게임 공개 배포 때 — 머지 조건, PR 명령, 공개 절차
---

# 머지 · 공개

## 브랜치 · PR
- 항상 최신 `main`에서 브랜치(세션이 정해 준 작업 브랜치가 있으면 그것). PR은 작게.
- 커밋 메시지 끝 줄은 그 세션의 안내를 따른다.
- PR 만들기: GitHub MCP/`gh pr create`가 403이면 `gh api repos/tjdwns6958-a11y/void-parasite/pulls -f title=… -f head=… -f base=main -f body=…`, 머지는 `gh api -X PUT …/pulls/<번호>/merge -f merge_method=merge`.

## 머지 (개발자 개입 최소 — 2026-12-01 개발자 결정)
- 구현 PR: **총괄이 직접 머지.** 조건: `tools/test/run.sh` 통과 · 검토 지적 반영 · 충돌 없음. 머지한 뒤 잠금 줄을 지운다(`vp-src-lock`).
- PM PR(문서·도구): 충돌 없음 · `python3 tools/audit.py --gate` 통과 → PM이 머지. 정리 PR은 머지 전 `doc-fidelity-reviewer` **반드시**(`vp-cleanup`). `src/`를 바꾼 PR은 `run.sh` 통과 뒤.
- 아트 PR: 그림·카드·`docs/art/`만. `tools/tasks.py --check` 통과·충돌 없음이면 **아트 디렉터가 직접 머지**. 아트 디렉터는 `src/`·`index.html`·빌드가 든 PR은 머지하지 않는다(총괄 몫).

## 공개 (반드시 머지한 뒤 `main`에서만 · 공개 배포 여부는 개발자에게 묻는다)
1. `python3 tools/build.py --min` → `dist/index.html`(줄 앞 공백·주석 줄 제거, 약 1.0MB). 시험은 보통 빌드(`index.html`)로 한다.
2. `mcp__claude-artifacts__publish_files` — slug는 `docs/roles/implementer.md` 1절 값, `base_version`은 `get_artifact`로 확인한 최신 버전 id, `shared_live:"public"`, `artifact_title`은 현재 제목, `title` "공허 기생충 vNNN", files `[{as:"index.html", path:<dist/index.html 절대 경로>}]`.
3. implementer.md 1절 '버전'을 갱신.
