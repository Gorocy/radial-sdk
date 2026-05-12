import { PublicKey, sendAndConfirmTransaction, Transaction } from "@solana/web3.js";
import * as dotenv from "dotenv";
import { RadialClient } from "../src/client";
import { getHub } from "../src/readers";
import { keeperRebalanceIx } from "../src/keeper";
import { findHubPda } from "../src/pdas";
import { getConnection } from "../src/connection";
import { loadWallet, getProvider } from "../src/node-wallet";

dotenv.config();

const HUB_MINT_STR = process.env.HUB_MINT;
if (!HUB_MINT_STR) {
  console.error("HUB_MINT env var not set — set it to the hub's mint pubkey");
  process.exit(1);
}
const HUB_MINT = new PublicKey(HUB_MINT_STR);

const INTERVAL_MS = Number(process.env.KEEPER_INTERVAL_MS ?? "15000");

async function tick(client: RadialClient): Promise<void> {
  const now = new Date().toISOString();
  try {
    const hub = await getHub(client, HUB_MINT);
    const total = hub.vaultBalance.add(hub.idleBalance);
    if (total.eqn(0)) {
      console.log(`[${now}] hub empty — skip`);
      return;
    }
    const rho = hub.vaultBalance.muln(10000).div(total).toNumber();
    const lo = hub.thetaLow;
    const hi = hub.thetaHigh;
    console.log(
      `[${now}] rho=${rho}bps thetaLow=${lo} thetaHigh=${hi} vault=${hub.vaultBalance.toString()} idle=${hub.idleBalance.toString()}`
    );

    if (rho >= lo && rho <= hi) {
      console.log(`[${now}] rho in range — no action`);
      return;
    }

    const [hubPda] = findHubPda(HUB_MINT, client.programId);
    const ix = await keeperRebalanceIx(client, hubPda);
    const tx = new Transaction().add(ix);
    const sig = await sendAndConfirmTransaction(getConnection(), tx, [loadWallet()]);
    console.log(`[${now}] rebalanced sig=${sig}`);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error(`[${now}] tick error:`, msg);
  }
}

async function main(): Promise<void> {
  const client = RadialClient.fromProvider(getProvider());
  console.log(
    `Keeper started, cluster=${process.env.CLUSTER ?? "localnet"} mint=${HUB_MINT.toBase58()} interval=${INTERVAL_MS}ms`
  );
  while (true) {
    await tick(client);
    await new Promise(resolve => setTimeout(resolve, INTERVAL_MS));
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
