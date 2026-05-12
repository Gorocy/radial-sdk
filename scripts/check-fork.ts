/**
 * Verifies a running mainnet-fork validator (started via `app/scripts/mainnet-fork.sh`).
 *
 * Connects to localhost:8899, asserts each of the four yield-protocol
 * programs is present + executable, and prints a summary.
 *
 * Usage:
 *   yarn ts-node app/scripts/check-fork.ts          # default RPC=http://127.0.0.1:8899
 *   FORK_RPC=http://… yarn ts-node app/scripts/check-fork.ts
 *
 * Exits 0 when all four programs resolve, 1 otherwise.
 */
import { Connection, PublicKey } from "@solana/web3.js";

// Stage 17: Jito SPL Stake Pool wycofany na rzecz built-in Solana Stake Program
// (native_stake adapter — no clone needed, dostępny on każdym validator).
const ADAPTERS: Record<string, string> = {
  Kamino: "KLend2g3cP87fffoy8q1mQqGKjrxjC8boSyAYavgmjD",
  Marginfi: "MFv2hWf31Z9kbCa1snEPYctwafyhdvnV7FZnsebVacA",
  Marinade: "MarBmsSgKXdrN1egZf5sqe1TMai9K1rChYNDJgjq7aD",
};

async function main(): Promise<void> {
  const rpc = process.env.FORK_RPC ?? "http://127.0.0.1:8899";
  const conn = new Connection(rpc, "confirmed");

  console.log(`Checking fork at ${rpc}…`);

  let allOk = true;
  for (const [name, idStr] of Object.entries(ADAPTERS)) {
    const id = new PublicKey(idStr);
    const info = await conn.getAccountInfo(id).catch(() => null);
    if (!info) {
      console.log(`  ✗ ${name.padEnd(10)} ${idStr}  (not found — clone failed?)`);
      allOk = false;
      continue;
    }
    if (!info.executable) {
      console.log(`  ✗ ${name.padEnd(10)} ${idStr}  (not executable)`);
      allOk = false;
      continue;
    }
    console.log(`  ✓ ${name.padEnd(10)} ${idStr}  (${info.data.length} bytes, owner=${info.owner.toBase58()})`);
  }

  if (!allOk) {
    console.error("\nOne or more adapter programs missing. Did you run `app/scripts/mainnet-fork.sh`?");
    process.exit(1);
  }

  console.log("\nAll three adapter programs resolved (Jito wycofany w Stage 17). Fork is ready for CPI integration tests.");
}

main().catch((e) => {
  console.error("check-fork failed:", e);
  process.exit(1);
});
