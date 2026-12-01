#!/usr/bin/env bash
# 표준 회귀 시험: 방 훑기 + 흐름 점검 p/c/v (+ ECO=1이면 화면 밖 10분 생태 시뮬레이션)
# 사용: tools/test/run.sh [게임 파일]   — 인자가 없으면 tools/build.py로 index.html을 새로 만든 뒤 그것을 시험
# 기록·스크린샷은 $OUT(기본 /tmp/vp-test)에. 통과/실패만 출력하고, 하나라도 실패하면 종료 코드 1.
set -u
cd "$(dirname "$0")/../.."
if [ $# -ge 1 ]; then GAME="$1"; else python3 tools/build.py >/dev/null || { echo "빌드 실패"; exit 1; }; GAME=index.html; fi
OUT="${OUT:-/tmp/vp-test}"; mkdir -p "$OUT"; export OUT
VER=$(grep -oE "VP_VER ?= ?'v[0-9]+'" "$GAME" | head -1 | grep -oE 'v[0-9]+')
echo "== $GAME ($VER) → 기록: $OUT"

timeout 300 node tools/test/roomscan.js "$GAME" > "$OUT/roomscan.txt" 2>&1 &
for k in p c v; do timeout 600 node tools/test/flow.js "$GAME" $k > "$OUT/flow_$k.txt" 2>&1 & done
if [ "${ECO:-0}" = 1 ]; then timeout 900 node tools/test/ecosim.js "$GAME" 1 1 10 > "$OUT/ecosim.txt" 2>&1 & fi
wait

fail=0
if tail -1 "$OUT/roomscan.txt" | grep -q 'vpErr 0 errs \[\]'; then echo "통과  방 훑기"; else echo "실패  방 훑기: $(tail -1 "$OUT/roomscan.txt" | cut -c1-200)"; fail=1; fi
for k in p c v; do
  f="$OUT/flow_$k.txt"
  if grep -q '^처음부터 ' "$f" && tail -1 "$f" | grep -q '^errs \[\]'; then echo "통과  흐름 $k"
  else echo "실패  흐름 $k: 마지막 단계 $(grep -oE '^[^ {]+( [^ {]+)*' "$f" | grep -v '^errs' | tail -1) / $(tail -1 "$f" | cut -c1-160)"; fail=1; fi
done
if [ "${ECO:-0}" = 1 ]; then
  if grep -q '"vpErr":0' "$OUT/ecosim.txt" && grep -q '"errs":\[\]' "$OUT/ecosim.txt"; then echo "통과  생태 10분 (개체 수: $OUT/ecosim.txt)"; else echo "실패  생태 10분: $(cut -c1-200 "$OUT/ecosim.txt")"; fail=1; fi
fi
[ $fail = 0 ] && echo "== 모두 통과" || echo "== 실패 있음 (흐름은 기록 카드 단추 타이밍으로 가끔 한 번 실패 → 다시 돌려 판단)"
exit $fail
