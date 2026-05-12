import { PublicKey } from "@solana/web3.js";
import * as dotenv from "dotenv";
import { RadialClient } from "../src/client";
import {
  getHub,
  getVolumeTracker,
  getKeeper,
  getNativeStakeVault,
  getNativeStakeBucket,
} from "../src/readers";
import { findHubPda, findNativeStakeVaultPda } from "../src/pdas";
import { getProvider } from "../src/node-wallet";

dotenv.config();

async function main(): Promise<void> {
  if (!process.env.HUB_MINT) {
    console.error("HUB_MINT not set");
    process.exit(1);
  }
  const mint = new PublicKey(process.env.HUB_MINT);
  const client = RadialClient.fromProvider(getProvider());
  const hub = await getHub(client, mint);

  const [hubPda] = findHubPda(mint, client.programId);
  const volume = await getVolumeTracker(client, hubPda);

  console.log("=== Hub ===");
  console.log({
    mint: mint.toBase58(),
    pda: hubPda.toBase58(),
    authority: hub.authority.toBase58(),
    pendingAdmin: hub.pendingAdmin.toBase58(),
    vaultBalance: hub.vaultBalance.toString(),
    idleBalance: hub.idleBalance.toString(),
    protocolPoolBalance: hub.protocolPoolBalance.toString(),
    protocolYieldBps: hub.protocolYieldBps,
    binCount: hub.binCount.toString(),
    binStepBps: hub.binStepBps,
    tMax: hub.tMax,
    kMax: hub.kMax,
    thetaLow: hub.thetaLow,
    thetaHigh: hub.thetaHigh,
    rhoTarget: hub.rhoTarget,
    paused: hub.paused,
  });

  console.log("\n=== Volume ===");
  console.log({
    slotWindowStart: volume.slotWindowStart.toString(),
    cumulativeVolume: volume.cumulativeVolume.toString(),
    slotCount: volume.slotCount.toString(),
  });

  // Try Keeper PDA dla wallet (admin/keeper status)
  const keeper = await getKeeper(client, hubPda, client.provider.wallet.publicKey);
  if (keeper) {
    console.log("\n=== Keeper (wallet is whitelisted) ===");
    console.log({
      authority: keeper.authority.toBase58(),
      hub: keeper.hub.toBase58(),
    });
  } else {
    console.log("\n=== Keeper === (wallet NIE whitelisted jako keeper)");
  }

  // Native stake vault (Stage 17 — singleton per hub)
  const [vaultPda] = findNativeStakeVaultPda(hubPda, client.programId);
  const nativeStake = await getNativeStakeVault(client, hubPda);
  if (nativeStake) {
    console.log("\n=== Native Stake Vault ===");
    console.log({
      pda: vaultPda.toBase58(),
      validatorVote: nativeStake.validatorVote.toBase58(),
      bucketSizeLamports: nativeStake.bucketSizeLamports.toString(),
      vaultBalance: nativeStake.vaultBalance.toString(),
      principalDeposited: nativeStake.principalDeposited.toString(),
      nextBucketIndex: nativeStake.nextBucketIndex,
      activeBucketCount: nativeStake.activeBucketCount,
      deactivatingBucketCount: nativeStake.deactivatingBucketCount,
      isActive: nativeStake.isActive,
    });

    // List buckets
    const total = nativeStake.nextBucketIndex;
    for (let i = 0; i < total; i++) {
      const bucket = await getNativeStakeBucket(client, vaultPda, i);
      if (bucket) {
        console.log(`  Bucket[${i}]:`, {
          state: bucket.state,
          deactivationEpoch: bucket.deactivationEpoch.toString(),
          initialLamports: bucket.initialLamports.toString(),
          stakeAccount: bucket.stakeAccount.toBase58(),
        });
      }
    }
  } else {
    console.log("\n=== Native Stake Vault === (brak — nie zarejestrowany)");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
