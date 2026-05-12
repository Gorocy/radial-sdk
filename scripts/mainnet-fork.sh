#!/usr/bin/env bash
# Mainnet-fork test harness for Radial DEX (Stage 8).
#
# Spins up a local solana-test-validator that clones the four yield-protocol
# programs from mainnet-beta, then deploys radial-dex against it. Used for
# real CPI integration tests that exercise the typed `declare_program!`
# adapters against actual on-chain protocol state.
#
# Required tooling: solana-cli, anchor-cli, jq.
#
# Usage:
#   ./mainnet-fork.sh                  # spawn validator, deploy, leave running
#   ./mainnet-fork.sh --reset          # wipe ledger first
#   ./mainnet-fork.sh --extra-account  # also clone reserve/bank/state accounts
#                                      # (set via FORK_EXTRA_ACCOUNTS env var)

set -euo pipefail

# ── Mainnet program IDs (must match programs/radial-dex/src/adapters/*.rs) ──
KAMINO_PROGRAM="KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD"
MARGINFI_PROGRAM="MFv2hWf31Z9kbCa1snEPYctwafyhdvnV7FZnsebVacA"
JITO_PROGRAM="SPoo1Ei8Zkk8sLdS6C3LKMkNmB2SrUaYsNvcqPgr3Ew"
MARINADE_PROGRAM="MarBmsSgKXdrN1egZf5sqe1TMai9K1rChYNDJgjq7aD"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
LEDGER_DIR="$ROOT/.fork-ledger"
RPC_URL="https://api.mainnet-beta.solana.com"

RESET=0
for arg in "$@"; do
  case "$arg" in
    --reset) RESET=1 ;;
  esac
done

if [[ $RESET -eq 1 ]] && [[ -d "$LEDGER_DIR" ]]; then
  echo "Wiping $LEDGER_DIR"
  rm -rf "$LEDGER_DIR"
fi

if ! command -v solana-test-validator >/dev/null; then
  echo "ERROR: solana-test-validator not found. Install solana-cli." >&2
  exit 1
fi

# Build extra-account args from FORK_EXTRA_ACCOUNTS (comma-separated).
EXTRA_ACCOUNT_ARGS=()
if [[ -n "${FORK_EXTRA_ACCOUNTS:-}" ]]; then
  IFS=',' read -ra accs <<<"$FORK_EXTRA_ACCOUNTS"
  for acc in "${accs[@]}"; do
    EXTRA_ACCOUNT_ARGS+=("--clone" "$acc")
  done
fi

echo "Starting mainnet-fork validator…"
echo "  Cloning programs:"
echo "    Kamino   $KAMINO_PROGRAM"
echo "    Marginfi $MARGINFI_PROGRAM"
echo "    Jito SP  $JITO_PROGRAM"
echo "    Marinade $MARINADE_PROGRAM"
if [[ ${#EXTRA_ACCOUNT_ARGS[@]} -gt 0 ]]; then
  echo "  Extra accounts: ${FORK_EXTRA_ACCOUNTS}"
fi

exec solana-test-validator \
  --reset \
  --ledger "$LEDGER_DIR" \
  --url "$RPC_URL" \
  --clone-upgradeable-program "$KAMINO_PROGRAM" \
  --clone-upgradeable-program "$MARGINFI_PROGRAM" \
  --clone-upgradeable-program "$JITO_PROGRAM" \
  --clone-upgradeable-program "$MARINADE_PROGRAM" \
  "${EXTRA_ACCOUNT_ARGS[@]}" \
  --bpf-program GDfGSEUJmPbKrchRhEvbGxfiEBndPrxwhpjRGtvAg45Z "$ROOT/target/deploy/radial_dex.so" \
  --rpc-port 8899
