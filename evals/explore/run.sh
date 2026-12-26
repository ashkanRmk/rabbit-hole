#!/bin/sh
# Runs arms on scenarios with both partners at medium effort, a few at a time, and stops when the allowance is nearly used.
#   evals/explore/run.sh "<arm> <arm>" "<scenario file> ..." [jobs] [models]
cd "$(dirname "$0")/../.." || exit 1
OUT=evals/explore/runs
mkdir -p "$OUT"
used() { cat "$OUT"/*/raw/*.assistant.jsonl 2>/dev/null | grep -o '"five_hour":{"utilization":[0-9.]*,"resetsAt":[0-9]*' | awk -F'[:,]' -v now="$(date +%s)" '$5 > now && $3 > most { most = $3 } END { print int(most * 100) }'; }
export OUT
for model in ${4:-claude-opus-5-6 claude-sonnet-5-6}; do for scenario in $2; do for arm in $1; do
  echo "--arm $arm --scenario $scenario --model $model --effort medium --out $OUT"
done; done; done | while read -r line; do [ "$(used)" -lt 70 ] && echo "$line" || echo "stopped: 70% of the five-hour allowance is used" >&2; done | xargs -P "${3:-8}" -L 1 node evals/harness/converse.mjs
