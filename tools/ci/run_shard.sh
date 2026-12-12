#!/usr/bin/env bash
# GitHub 시험: tools/tests/test*.js 를 SHARD/SHARDS 몫만 돌림 (Build 606~)
# 결과: 통과·실패 개수와 실패한 시험 이름을 ci_result.txt 에 적음
set -u
SHARD=${SHARD:-0}; SHARDS=${SHARDS:-1}
mkdir -p shots
pass=0; fail=0; failed=(); retried=()
i=0
LIST=${TESTS:-$(ls tools/tests/test*.js | sort -V)}   # TESTS="tools/tests/test10.js ..." 이면 그것만
for f in $LIST; do
  if [ $((i % SHARDS)) -eq "$SHARD" ]; then
    name=$(basename "$f" .js)
    if timeout 600 node "$f" > "shots/$name.log" 2>&1; then pass=$((pass+1)); echo "PASS $name"
    elif echo "RETRY $name" && tail -15 "shots/$name.log" && timeout 600 node "$f" > "shots/$name.retry.log" 2>&1; then pass=$((pass+1)); retried+=("$name"); echo "PASS(retry) $name"   # 무작위 때문에 가끔 지는 시험: 한 번 더
    else fail=$((fail+1)); failed+=("$name"); echo "FAIL $name"; tail -15 "shots/$name.retry.log"; fi
  fi
  i=$((i+1))
done
echo "pass=$pass fail=$fail failed=${failed[*]:-} retried=${retried[*]:-}" | tee ci_result.txt
[ "$fail" -eq 0 ]
