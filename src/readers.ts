import { PublicKey } from "@solana/web3.js";
import { RadialClient } from "./client";
import {
  findHubPda,
  findBinPda,
  findPositionPda,
  findKeeperPda,
  findCpmmExtPda,
  findVolumeTrackerPda,
  findKaminoVaultPda,
  findMarginfiVaultPda,
  findMarinadeVaultPda,
  findNativeStakeVaultPda,
  findNativeStakeBucketPda,
} from "./pdas";
import type {
  HubAccount,
  BinAccount,
  Position,
  Keeper,
  CpmmExtension,
  VolumeTracker,
  KaminoYieldVault,
  MarginfiYieldVault,
  MarinadeYieldVault,
  NativeStakeYieldVault,
  NativeStakeBucket,
} from "./types";

// ════════════════════════════════════════════════════════════════════════════
// Core hub / bin / position / keeper
// ════════════════════════════════════════════════════════════════════════════

export async function getHub(client: RadialClient, mint: PublicKey): Promise<HubAccount> {
  const [hubPda] = findHubPda(mint, client.programId);
  return await client.program.account.hubAccount.fetch(hubPda);
}

export async function getBin(
  client: RadialClient,
  hub: PublicKey,
  tokenXMint: PublicKey,
  index: number,
): Promise<BinAccount> {
  const [binPda] = findBinPda(hub, tokenXMint, index, client.programId);
  return await client.program.account.binAccount.fetch(binPda);
}

export async function getPosition(
  client: RadialClient,
  user: PublicKey,
  bin: PublicKey,
): Promise<Position | null> {
  const [pda] = findPositionPda(user, bin, client.programId);
  try {
    return await client.program.account.position.fetch(pda);
  } catch {
    return null;
  }
}

export async function getKeeper(
  client: RadialClient,
  hub: PublicKey,
  keeperAuthority: PublicKey,
): Promise<Keeper | null> {
  const [pda] = findKeeperPda(hub, keeperAuthority, client.programId);
  try {
    return await client.program.account.keeper.fetch(pda);
  } catch {
    return null;
  }
}

export async function getCpmmExtension(
  client: RadialClient,
  bin: PublicKey,
): Promise<CpmmExtension | null> {
  const [pda] = findCpmmExtPda(bin, client.programId);
  try {
    return await client.program.account.cpmmExtension.fetch(pda);
  } catch {
    return null;
  }
}

export async function getVolumeTracker(
  client: RadialClient,
  hub: PublicKey,
): Promise<VolumeTracker> {
  const [pda] = findVolumeTrackerPda(hub, client.programId);
  return await client.program.account.volumeTracker.fetch(pda);
}

// ════════════════════════════════════════════════════════════════════════════
// Yield vaults
// ════════════════════════════════════════════════════════════════════════════

export async function getKaminoVault(
  client: RadialClient,
  mint: PublicKey,
  vaultIndex: number,
): Promise<KaminoYieldVault | null> {
  const [pda] = findKaminoVaultPda(mint, vaultIndex, client.programId);
  try {
    return await client.program.account.kaminoYieldVault.fetch(pda);
  } catch {
    return null;
  }
}

export async function getMarginfiVault(
  client: RadialClient,
  mint: PublicKey,
  vaultIndex: number,
): Promise<MarginfiYieldVault | null> {
  const [pda] = findMarginfiVaultPda(mint, vaultIndex, client.programId);
  try {
    return await client.program.account.marginfiYieldVault.fetch(pda);
  } catch {
    return null;
  }
}

export async function getMarinadeVault(
  client: RadialClient,
  mint: PublicKey,
  vaultIndex: number,
): Promise<MarinadeYieldVault | null> {
  const [pda] = findMarinadeVaultPda(mint, vaultIndex, client.programId);
  try {
    return await client.program.account.marinadeYieldVault.fetch(pda);
  } catch {
    return null;
  }
}

export async function getNativeStakeVault(
  client: RadialClient,
  hub: PublicKey,
): Promise<NativeStakeYieldVault | null> {
  const [pda] = findNativeStakeVaultPda(hub, client.programId);
  try {
    return await client.program.account.nativeStakeYieldVault.fetch(pda);
  } catch {
    return null;
  }
}

export async function getNativeStakeBucket(
  client: RadialClient,
  vault: PublicKey,
  bucketIndex: number,
): Promise<NativeStakeBucket | null> {
  const [pda] = findNativeStakeBucketPda(vault, bucketIndex, client.programId);
  try {
    return await client.program.account.nativeStakeBucket.fetch(pda);
  } catch {
    return null;
  }
}
