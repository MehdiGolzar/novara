#!/usr/bin/env bash
set -euo pipefail

report=$(mktemp)
trap 'rm -f -- "$report"' EXIT
failed=0

# Run all three checks even if an earlier one reports an advisory.
for scope in all production deprecations; do
  case "$scope" in
    all) command=(pnpm audit) ;;
    production) command=(pnpm audit --prod) ;;
    deprecations) command=(pnpm audit deprecations) ;;
  esac
  echo "Checking $scope dependencies"
  if "${command[@]}" > "$report" 2>&1; then
    cat "$report"
  else
    failed=1
    if grep -Eq 'ERR_PNPM_AUDIT_BAD_RESPONSE|ERR_PNPM_FETCH_|ENOTFOUND|EAI_AGAIN|ECONNRESET|ETIMEDOUT' "$report"; then
      echo "Audit unavailable for $scope. Check registry connectivity and retry." >&2
    else
      echo "Audit failed for $scope. Review the findings or command error below." >&2
      cat "$report" >&2
    fi
  fi
done
exit "$failed"
