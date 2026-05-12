import {
  Keypair,
  PublicKey,
  Transaction,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import * as dotenv from "dotenv";
import { RadialClient } from "../src/client";
import { initializeIx } from "../src/admin";
import { findHubPda } from "../src/pdas";
import { getConnection } from "../src/connection";
import { loadWallet, getProvider } from "../src/node-wallet";

dotenv.config();

async function main(): Promise<void> {
  const client = RadialClient.fromProvider(getProvider());
  const wallet = loadWallet();
  const conn = getConnection();

  let mint: PublicKey;
  if (process.env.HUB_MINT) {
    mint = new PublicKey(process.env.HUB_MINT);
    console.log(`Using existing mint: ${mint.toBase58()}`);
  } else {
    const fresh = Keypair.generate();
    mint = fresh.publicKey;
    console.log(`Generated fresh mint: ${mint.toBase58()}`);
    console.log("(NOTE: create the SPL mint via spl-token CLI before running this script.)");
  }

  const [hubPda] = findHubPda(mint, client.programId);
  console.log(`Hub PDA: ${hubPda.toBase58()}`);

  const existing = await conn.getAccountInfo(hubPda);
  if (existing !== null) {
    console.log(`Hub already initialized at ${hubPda.toBase58()} — skipping`);
    return;
  }

  const ix = await initializeIx(client, {
    mint,
    binStepBps: Number(process.env.BIN_STEP_BPS ?? "10"),
    tMax: Number(process.env.T_MAX ?? "32"),
  });
  const tx = new Transaction().add(ix);
  const sig = await sendAndConfirmTransaction(conn, tx, [wallet]);
  console.log(`Hub initialized: sig=${sig}`);
  console.log(`\nUpdate .env:\n  HUB_MINT=${mint.toBase58()}`);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
