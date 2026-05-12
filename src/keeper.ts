import {
  PublicKey,
  AccountMeta,
  SystemProgram,
  SYSVAR_CLOCK_PUBKEY,
  SYSVAR_RENT_PUBKEY,
  SYSVAR_STAKE_HISTORY_PUBKEY,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  NATIVE_MINT,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import BN from "bn.js";
import { RadialClient } from "./client";
import {
  findKeeperPda,
  findVolumeTrackerPda,
  findKaminoVaultPda,
  findMarginfiVaultPda,
  findMarinadeVaultPda,
  findNativeStakeVaultPda,
  findNativeStakeBucketPda,
  findNativeStakeAccountPda,
} from "./pdas";

// Solana built-in stake program + config.
const STAKE_PROGRAM_ID = new PublicKey("Stake11111111111111111111111111111111111111");
const STAKE_CONFIG_ID = new PublicKey("StakeConfig11111111111111111111111111111111");

// ════════════════════════════════════════════════════════════════════════════
// Keeper rebalance
// ════════════════════════════════════════════════════════════════════════════

/// Keeper rebalance — accounting-only (rho update based on volume tracker).
/// Yield deposit/withdraw are separate instructions after Stage 17.
export async function keeperRebalanceIx(
  client: RadialClient,
  hub: PublicKey,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [volumeTracker] = findVolumeTrackerPda(hub, client.programId);

  return await client.program.methods
    .keeperRebalance()
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      volumeTracker,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Yield deposit / withdraw (Kamino, Marginfi, Marinade)
// ════════════════════════════════════════════════════════════════════════════

export async function yieldDepositIx(
  client: RadialClient,
  hub: PublicKey,
  amount: number | BN,
  yieldProgram: PublicKey,
  yieldVault: PublicKey,
  protocolAccounts: AccountMeta[] = [],
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  return await client.program.methods
    .yieldDeposit(new BN(amount.toString()))
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      yieldProgram,
      vault: yieldVault,
    })
    .remainingAccounts(protocolAccounts)
    .instruction();
}

export async function yieldWithdrawIx(
  client: RadialClient,
  hub: PublicKey,
  amount: number | BN,
  yieldProgram: PublicKey,
  yieldVault: PublicKey,
  protocolAccounts: AccountMeta[] = [],
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  return await client.program.methods
    .yieldWithdraw(new BN(amount.toString()))
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      yieldProgram,
      vault: yieldVault,
    })
    .remainingAccounts(protocolAccounts)
    .instruction();
}

/// Claim accrued yield from the protocol — claimed amount → hub.protocol_pool_balance
/// + LP share (vault_balance increment). Destination token ATA receives nothing
/// (CPI to protocol moves tokens). Hub_vault_token_ata is write-accessed for
/// idle balance update if the protocol returns the underlying token.
export async function claimYieldExternalIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  amount: number | BN,
  yieldProgram: PublicKey,
  yieldVault: PublicKey,
  destinationTokenAta: PublicKey,
  protocolAccounts: AccountMeta[] = [],
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);
  return await client.program.methods
    .claimYieldExternal(new BN(amount.toString()))
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      yieldProgram,
      vault: yieldVault,
      hubVaultTokenAta,
      destinationTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
    })
    .remainingAccounts(protocolAccounts)
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Native stake bucket lifecycle (Stage 17)
// ════════════════════════════════════════════════════════════════════════════

/// Creates a new bucket (delegation to the validator). Each bucket holds
/// `bucket_size_lamports` (default 100 SOL) in a stake account PDA.
/// `bucket_index` = vault.next_bucket_index (incremented after).
export async function stakeCreateBucketIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  validatorVote: PublicKey,
  nextBucketIndex: number,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findNativeStakeVaultPda(hub, client.programId);
  const [bucket] = findNativeStakeBucketPda(vault, nextBucketIndex, client.programId);
  const [stakeAccount] = findNativeStakeAccountPda(vault, nextBucketIndex, client.programId);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);
  const transientWsolAta = getAssociatedTokenAddressSync(NATIVE_MINT, vault, true);

  return await client.program.methods
    .stakeCreateBucket()
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      vault,
      bucket,
      stakeAccount,
      validatorVote,
      hubVaultTokenAta,
      transientWsolAta,
      mint: hubMint,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      rent: SYSVAR_RENT_PUBKEY,
      clock: SYSVAR_CLOCK_PUBKEY,
      stakeHistory: SYSVAR_STAKE_HISTORY_PUBKEY,
      stakeConfig: STAKE_CONFIG_ID,
      stakeProgram: STAKE_PROGRAM_ID,
    })
    .instruction();
}

/// Deactivate a bucket — stake account moves into the `deactivating` epoch.
/// In the next epoch you can `stake_withdraw_bucket`.
export async function stakeDeactivateBucketIx(
  client: RadialClient,
  hub: PublicKey,
  bucketIndex: number,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findNativeStakeVaultPda(hub, client.programId);
  const [bucket] = findNativeStakeBucketPda(vault, bucketIndex, client.programId);
  const [stakeAccount] = findNativeStakeAccountPda(vault, bucketIndex, client.programId);

  return await client.program.methods
    .stakeDeactivateBucket(bucketIndex)
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      vault,
      bucket,
      stakeAccount,
      clock: SYSVAR_CLOCK_PUBKEY,
      stakeProgram: STAKE_PROGRAM_ID,
    })
    .instruction();
}

/// Withdraw deactivated stake — transient wSOL → unwrapped → hub_vault_token_ata.
/// Required: deactivation epoch < current epoch.
export async function stakeWithdrawBucketIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  bucketIndex: number,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findNativeStakeVaultPda(hub, client.programId);
  const [bucket] = findNativeStakeBucketPda(vault, bucketIndex, client.programId);
  const [stakeAccount] = findNativeStakeAccountPda(vault, bucketIndex, client.programId);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);
  const transientWsolAta = getAssociatedTokenAddressSync(NATIVE_MINT, vault, true);

  return await client.program.methods
    .stakeWithdrawBucket(bucketIndex)
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      vault,
      bucket,
      stakeAccount,
      hubVaultTokenAta,
      transientWsolAta,
      mint: hubMint,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      clock: SYSVAR_CLOCK_PUBKEY,
      stakeHistory: SYSVAR_STAKE_HISTORY_PUBKEY,
      stakeProgram: STAKE_PROGRAM_ID,
    })
    .instruction();
}

/// Re-sync vault accounting from current stake account balances.
/// `protocolAccounts` = remaining_accounts = all active bucket+stake_account
/// pairs (buckets[].address, stake_accounts[].address pairs). Empty allows a sync
/// of "no active buckets" (delegation from zero).
export async function syncNativeStakeIx(
  client: RadialClient,
  hub: PublicKey,
  protocolAccounts: AccountMeta[] = [],
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findNativeStakeVaultPda(hub, client.programId);

  return await client.program.methods
    .syncNativeStake()
    .accountsPartial({
      hub,
      keeper: keeperAuthority,
      keeperPda,
      vault,
    })
    .remainingAccounts(protocolAccounts)
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Yield balance syncs (Stage 7, updated with Stage 17 keeper_pda)
// ════════════════════════════════════════════════════════════════════════════

export async function syncKaminoVaultBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  newBalance: number | BN,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findKaminoVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .syncKaminoVaultBalance(new BN(newBalance.toString()))
    .accountsPartial({
      hub,
      vault,
      mint,
      authority: keeperAuthority,
      keeperPda,
    })
    .instruction();
}

export async function syncMarginfiVaultBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  newBalance: number | BN,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findMarginfiVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .syncMarginfiVaultBalance(new BN(newBalance.toString()))
    .accountsPartial({
      hub,
      vault,
      mint,
      authority: keeperAuthority,
      keeperPda,
    })
    .instruction();
}

export async function syncMarinadeVaultBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  newBalance: number | BN,
): Promise<TransactionInstruction> {
  const keeperAuthority = client.provider.wallet.publicKey;
  const [keeperPda] = findKeeperPda(hub, keeperAuthority, client.programId);
  const [vault] = findMarinadeVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .syncMarinadeVaultBalance(new BN(newBalance.toString()))
    .accountsPartial({
      hub,
      vault,
      mint,
      authority: keeperAuthority,
      keeperPda,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Permissionless CPI-side reconciliation (Stage 9)
// ════════════════════════════════════════════════════════════════════════════

export async function reconcileKaminoBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  reserve: PublicKey,
  ourCtokenAta: PublicKey,
): Promise<TransactionInstruction> {
  const [vault] = findKaminoVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .reconcileKaminoBalance()
    .accountsPartial({ hub, vault, mint, reserve, ourCtokenAta })
    .instruction();
}

export async function reconcileMarginfiBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  bank: PublicKey,
  ourShareAccount: PublicKey,
): Promise<TransactionInstruction> {
  const [vault] = findMarginfiVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .reconcileMarginfiBalance()
    .accountsPartial({ hub, vault, mint, bank, ourShareAccount })
    .instruction();
}

export async function reconcileMarinadeBalanceIx(
  client: RadialClient,
  hub: PublicKey,
  mint: PublicKey,
  vaultIndex: number,
  marinadeState: PublicKey,
  ourMsolAta: PublicKey,
): Promise<TransactionInstruction> {
  const [vault] = findMarinadeVaultPda(mint, vaultIndex, client.programId);
  return await client.program.methods
    .reconcileMarinadeBalance()
    .accountsPartial({ hub, vault, mint, marinadeState, ourMsolAta })
    .instruction();
}
