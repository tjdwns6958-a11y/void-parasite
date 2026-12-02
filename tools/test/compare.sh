#!/usr/bin/env bash
# 정리 전후 '게임이 똑같이 도는가' 평가: 기준 커밋과 지금을 같은 시드로 돌려 결과를 글자 단위로 비교한다.
# 사용: [ECO=1] tools/test/compare.sh 기준커밋      (예: tools/test/compare.sh $(git merge-base HEAD origin/main))
# 순서: 호출 해결(callcheck) → 흐름 p·c·v·HUD 스냅숏·보스 AI 4종(기준·지금 글자 비교) → 방 훑기·(ECO=1이면) 생태 10분(지금 빌드 오류 여부만). 흐름은 시드 고정이라 같은 코드면 결과가 같다.
# 다르면 첫 차이를 보여 준다 → 의도한 동작 변경이 아니면 정리가 동작을 바꾼 것.
# 보스 AI는 aisim.js(루프를 멈추고 update를 직접 돌림)가, HUD는 hudsnap.js가 본다. 몬스터 AI는 흐름 시험에서 시드 고정으로 같이 돈다.
set -u
cd "$(dirname "$0")/../.."
BASE="${1:?기준 커밋을 적으세요}"
OUT="${OUT:-/tmp/vp-compare}"; rm -rf "$OUT"; mkdir -p "$OUT/a" "$OUT/b"
fail=0
if python3 tools/callcheck.py >"$OUT/callcheck.txt" 2>&1; then echo "통과  호출 해결(callcheck)"; else echo "실패  호출 해결: $(grep ✗ "$OUT/callcheck.txt" | head -3 | tr '\n' ' ')"; fail=1; fi
TMP=$(mktemp -d); git worktree add --detach -q "$TMP/base" "$BASE" || exit 1
trap 'git worktree remove --force "$TMP/base" 2>/dev/null' EXIT
(cd "$TMP/base" && python3 tools/build.py -o "$OUT/a.html" >/dev/null) || { echo "기준 빌드 실패"; exit 1; }
python3 tools/build.py -o "$OUT/b.html" >/dev/null || { echo "지금 빌드 실패"; exit 1; }
norm() { sed -E 's/v[0-9]{3}/vNNN/g' "$1"; }
# 부하가 크면 프레임 타이밍이 흔들려 같은 코드도 결과가 달라진다(2026-12-02 확인: 8개 동시 실행은 달랐고 기준·지금 한 쌍씩은 같았음).
# 그래서 시험 하나를 기준·지금 두 개씩만 동시에 돌린다.
pair() { # 이름 스크립트 [html 뒤 인자…]
  local n="$1" js="$2"; shift 2
  OUT="$OUT/a" timeout 900 node "$js" "$OUT/a.html" "$@" > "$OUT/a/$n.txt" 2>&1 &
  OUT="$OUT/b" timeout 900 node "$js" "$OUT/b.html" "$@" > "$OUT/b/$n.txt" 2>&1 &
  wait
}
names="flow_p flow_c flow_v"
for k in p c v; do pair flow_$k tools/test/flow.js $k; done
# 방 훑기·생태 시뮬레이션은 같은 빌드끼리도 결과가 매번 달라(프레임 타이밍이 난수 소비에 섞임, 2026-12-02 확인) 글자 비교가 맞지 않는다 → '지금 빌드에 오류가 없는가'만 본다.
# HUD 스냅숏(hudsnap.js): 게임 루프를 멈추고 방 16개×상태 5개의 그리기 명령·글자를 비교. 드물게 시작 상태가 흔들려 달라지므로 같은 결과가 나올 때까지 최대 3번.
for t in 1 2 3; do
  pair hudsnap tools/test/hudsnap.js
  diff -q <(norm "$OUT/a/hudsnap.txt") <(norm "$OUT/b/hudsnap.txt") >/dev/null && break
done
names="$names hudsnap"
# 보스 AI(aisim.js): 코드 플레이로 보스 방에 들어간 뒤 루프를 멈추고 update를 직접 돌려 상태를 비교(흐름 시험은 보스 체력을 0으로 만들어 AI를 못 본다).
for b in p c v sw; do
  n=2400; [ $b = sw ] && n=4000
  for t in 1 2 3; do   # 부하가 크면 드물게 시작 상태가 흔들리므로 같은 결과가 나올 때까지 최대 3번
    pair ai_$b tools/test/aisim.js $b $n
    diff -q <(norm "$OUT/a/ai_$b.txt") <(norm "$OUT/b/ai_$b.txt") >/dev/null && break
  done
  names="$names ai_$b"
done
pair roomscan tools/test/roomscan.js
if tail -1 "$OUT/b/roomscan.txt" | grep -q 'vpErr 0 errs \[\]'; then echo "통과  방 훑기(오류 없음)"; else echo "실패  방 훑기: $(tail -1 "$OUT/b/roomscan.txt" | cut -c1-200)"; fail=1; fi
if [ "${ECO:-0}" = 1 ]; then
  pair ecosim tools/test/ecosim.js 1 1 10
  if grep -q '"vpErr":0' "$OUT/b/ecosim.txt" && grep -q '"errs":\[\]' "$OUT/b/ecosim.txt"; then echo "통과  생태 10분(오류 없음)"; else echo "실패  생태 10분: $(cut -c1-200 "$OUT/b/ecosim.txt")"; fail=1; fi
fi
for f in $names; do
  if diff -q <(norm "$OUT/a/$f.txt") <(norm "$OUT/b/$f.txt") >/dev/null; then echo "같음  $f"
  else echo "다름  $f — 첫 차이: $(diff <(norm "$OUT/a/$f.txt") <(norm "$OUT/b/$f.txt") | head -4 | cut -c1-200 | tr '\n' ' ')"; fail=1; fi
done
[ $fail = 0 ] && echo "== 정리 전후 동작 같음" || echo "== 차이 있음 (기록: $OUT)"
exit $fail
