import {
  PublicKey,
  SystemProgram,
  SYSVAR_RENT_PUBKEY,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import BN from "bn.js";
import { RadialClient } from "./client";
import {
  findHubPda,
  findBinPda,
  findVolumeTrackerPda,
  findKeeperPda,
  findKaminoVaultPda,
  findMarginfiVaultPda,
  findMarinadeVaultPda,
  findNativeStakeVaultPda,
} from "./pdas";

// ════════════════════════════════════════════════════════════════════════════
// Hub admin
// ════════════════════════════════════════════════════════════════════════════

export interface InitializeArgs {
  mint: PublicKey;
  binStepBps: number;
  tMax: number;
}

export async function initializeIx(
  client: RadialClient,
  args: InitializeArgs,
): Promise<TransactionInstruction> {
  const { mint, binStepBps, tMax } = args;
  const [hubPda] = findHubPda(mint, client.programId);
  const [volumeTracker] = findVolumeTrackerPda(hubPda, client.programId);

  return await client.program.methods
    .initialize(mint, binStepBps, tMax)
    .accountsPartial({
      hub: hubPda,
      volumeTracker,
      mintAccount: mint,
      payer: client.provider.wallet.publicKey,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export interface SetHubConfigArgs {
  newTMax?: number | null;
  newKMax?: number | null;
  newThetaLow?: number | null;
  newThetaHigh?: number | null;
  newRhoTarget?: number | null;
  newThresholdTau?: number | null;
  newBinStepBps?: number | null;
  newProtocolYieldBps?: number | null;
}

export async function setHubConfigIx(
  client: RadialClient,
  hub: PublicKey,
  args: SetHubConfigArgs,
): Promise<TransactionInstruction> {
  return await client.program.methods
    .setHubConfig(
      args.newTMax ?? null,
      args.newKMax ?? null,
      args.newThetaLow ?? null,
      args.newThetaHigh ?? null,
      args.newRhoTarget ?? null,
      args.newThresholdTau ?? null,
      args.newBinStepBps ?? null,
      args.newProtocolYieldBps ?? null,
    )
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
    })
    .instruction();
}

export async function setPausedIx(
  client: RadialClient,
  hub: PublicKey,
  paused: boolean,
): Promise<TransactionInstruction> {
  return await client.program.methods
    .setPaused(paused)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// 2-step admin transfer (Stage 15)
// ════════════════════════════════════════════════════════════════════════════

export async function proposeAdminIx(
  client: RadialClient,
  hub: PublicKey,
  newAdmin: PublicKey,
): Promise<TransactionInstruction> {
  return await client.program.methods
    .proposeAdmin(newAdmin)
    .accountsPartial({
      hub,
      admin: client.provider.wallet.publicKey,
    })
    .instruction();
}

/// Signer = `new_admin` from the previous propose_admin (must be the wallet in
/// client.provider — or swap the client so the provider holds the new admin).
export async function acceptAdminIx(
  client: RadialClient,
  hub: PublicKey,
): Promise<TransactionInstruction> {
  return await client.program.methods
    .acceptAdmin()
    .accountsPartial({
      hub,
      newAdmin: client.provider.wallet.publicKey,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Keeper whitelist
// ════════════════════════════════════════════════════════════════════════════

export async function addKeeperIx(
  client: RadialClient,
  hub: PublicKey,
  keeperAuthority: PublicKey,
): Promise<TransactionInstruction> {
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  return await client.program.methods
    .addKeeper(keeperAuthority)
    .accountsPartial({
      hub,
      admin: client.provider.wallet.publicKey,
      keeper: keeperPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function removeKeeperIx(
  client: RadialClient,
  hub: PublicKey,
  keeperAuthority: PublicKey,
): Promise<TransactionInstruction> {
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  return await client.program.methods
    .removeKeeper()
    .accountsPartial({
      hub,
      admin: client.provider.wallet.publicKey,
      keeper: keeperPda,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// POLP withdraw (Stage 10)
// ════════════════════════════════════════════════════════════════════════════

export async function adminWithdrawPolpIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  amount: number | BN,
  destinationTokenAta: PublicKey,
): Promise<TransactionInstruction> {
  const vaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);
  return await client.program.methods
    .adminWithdrawPolp(new BN(amount.toString()))
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vaultTokenAta,
      destinationTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// DLMM bins (curve_type=0,1 — ConstantPrice / ConstantProduct; CPMM=2 separately)
// ════════════════════════════════════════════════════════════════════════════

export const CURVE_CONSTANT_PRICE = 0;
export const CURVE_CONSTANT_PRODUCT = 1;
export const CURVE_CPMM = 2;

export async function initializeDlmmBinIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  index: number | BN,
  curveType: 0 | 1,
  feeBps: number,
  baseStepBps: number,
  initialPrice: number | BN,
): Promise<TransactionInstruction> {
  const [binPda] = findBinPda(hub, tokenXMint, index, client.programId);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  return await client.program.methods
    .initializeDlmmBin(
      new BN(index.toString()),
      curveType,
      feeBps,
      baseStepBps,
      new BN(initialPrice.toString()),
    )
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      tokenXMint,
      hubTokenMint: hubMint,
      hubVaultTokenAta,
      bin: binPda,
      binTokenXAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      rent: SYSVAR_RENT_PUBKEY,
    })
    .instruction();
}

export async function setBinStatusIx(
  client: RadialClient,
  hub: PublicKey,
  tokenXMint: PublicKey,
  index: number | BN,
  newStatus: 0 | 1 | 2,
): Promise<TransactionInstruction> {
  const [binPda] = findBinPda(hub, tokenXMint, index, client.programId);
  return await client.program.methods
    .setBinStatus(new BN(index.toString()), newStatus)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      tokenXMint,
      bin: binPda,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Yield vaults: Kamino / Marginfi / Marinade / native stake
// ════════════════════════════════════════════════════════════════════════════

export async function registerKaminoVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  lendingMarket: PublicKey,
  reserve: PublicKey,
): Promise<TransactionInstruction> {
  const [vaultPda] = findKaminoVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .registerKaminoVault(mint, vaultIndex, lendingMarket, reserve)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function registerMarginfiVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  group: PublicKey,
  bank: PublicKey,
): Promise<TransactionInstruction> {
  const [vaultPda] = findMarginfiVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .registerMarginfiVault(mint, vaultIndex, group, bank)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function registerMarinadeVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  marinadeState: PublicKey,
  reserve: PublicKey,
): Promise<TransactionInstruction> {
  const [vaultPda] = findMarinadeVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .registerMarinadeVault(mint, vaultIndex, marinadeState, reserve)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function registerNativeStakeVaultIx(
  client: RadialClient,
  hub: PublicKey,
  validatorVote: PublicKey,
  bucketSizeLamports: number | BN,
): Promise<TransactionInstruction> {
  const [vaultPda] = findNativeStakeVaultPda(hub, client.programId);
  return await client.program.methods
    .registerNativeStakeVault(validatorVote, new BN(bucketSizeLamports.toString()))
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function closeKaminoVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
): Promise<TransactionInstruction> {
  const [vaultPda] = findKaminoVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .closeKaminoVault(mint, vaultIndex)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function closeMarginfiVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
): Promise<TransactionInstruction> {
  const [vaultPda] = findMarginfiVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .closeMarginfiVault(mint, vaultIndex)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function closeMarinadeVaultIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
): Promise<TransactionInstruction> {
  const [vaultPda] = findMarinadeVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .closeMarinadeVault(mint, vaultIndex)
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export async function closeNativeStakeVaultIx(
  client: RadialClient,
  hub: PublicKey,
): Promise<TransactionInstruction> {
  const [vaultPda] = findNativeStakeVaultPda(hub, client.programId);
  return await client.program.methods
    .closeNativeStakeVault()
    .accountsPartial({
      hub,
      authority: client.provider.wallet.publicKey,
      vault: vaultPda,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}
