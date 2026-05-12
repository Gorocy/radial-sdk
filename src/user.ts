import { PublicKey, SystemProgram, SYSVAR_RENT_PUBKEY, TransactionInstruction } from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import BN from "bn.js";
import { RadialClient } from "./client";
import { findBinPda, findPositionPda, findCpmmExtPda, findLpMintPda } from "./pdas";

// ════════════════════════════════════════════════════════════════════════════
// DLMM LP (curve_type=0,1)
// ════════════════════════════════════════════════════════════════════════════

export interface AddLiquidityArgs {
  amountX: number | BN;
  amountHub: number | BN;
  minLiquidityShare: BN;
}

/// Add liquidity to a DLMM bin (curve_type=0 ConstantPrice or 1 ConstantProduct).
/// Creates the Position PDA if it doesn't exist (init_if_needed).
export async function addLiquidityIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  binIndex: number | BN,
  args: AddLiquidityArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binPda] = findBinPda(hub, tokenXMint, binIndex, client.programId);
  const [position] = findPositionPda(user, binPda, client.programId);
  const userTokenXAta = getAssociatedTokenAddressSync(tokenXMint, user, true);
  const userHubTokenAta = getAssociatedTokenAddressSync(hubMint, user, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .addLiquidity(new BN(args.amountX.toString()), new BN(args.amountHub.toString()), args.minLiquidityShare)
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      user,
      position,
      userTokenXAta,
      userHubTokenAta,
      binTokenXAta,
      hubVaultTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export interface RemoveLiquidityArgs {
  liquidityBurn: BN;
  minTokenXOut: number | BN;
  minHubTokenOut: number | BN;
}

export async function removeLiquidityIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  binIndex: number | BN,
  args: RemoveLiquidityArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binPda] = findBinPda(hub, tokenXMint, binIndex, client.programId);
  const [position] = findPositionPda(user, binPda, client.programId);
  const userTokenXAta = getAssociatedTokenAddressSync(tokenXMint, user, true);
  const userHubTokenAta = getAssociatedTokenAddressSync(hubMint, user, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .removeLiquidity(
      args.liquidityBurn,
      new BN(args.minTokenXOut.toString()),
      new BN(args.minHubTokenOut.toString()),
    )
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      user,
      position,
      userTokenXAta,
      userHubTokenAta,
      binTokenXAta,
      hubVaultTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// Swap (Stage 14 — per-bin)
// ════════════════════════════════════════════════════════════════════════════

export interface SwapInBinArgs {
  amountIn: number | BN;
  /// 0 = token_x → hub_token, 1 = hub_token → token_x.
  side: 0 | 1;
  minAmountOut: number | BN;
  /// MEV mitigation — instruction reverts if `Clock::get().slot > deadline_slot`.
  deadlineSlot: number | BN;
}

export async function swapInBinIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  binIndex: number | BN,
  args: SwapInBinArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binPda] = findBinPda(hub, tokenXMint, binIndex, client.programId);
  const userTokenXAta = getAssociatedTokenAddressSync(tokenXMint, user, true);
  const userHubTokenAta = getAssociatedTokenAddressSync(hubMint, user, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .swapInBin(
      new BN(args.amountIn.toString()),
      args.side,
      new BN(args.minAmountOut.toString()),
      new BN(args.deadlineSlot.toString()),
    )
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      user,
      userTokenXAta,
      userHubTokenAta,
      binTokenXAta,
      hubVaultTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
    })
    .instruction();
}

export interface CrossBinSwapBinInfo {
  tokenXMint: PublicKey;
  index: number | BN;
}

export interface CrossBinSwapArgs {
  amountIn: number | BN;
  minAmountOut: number | BN;
  /// Minimum hub_token netting netto (after fee + traversal). Floor; prevents
  /// adversarial cross-bin underflow.
  minHubEquivalent: number | BN;
  deadlineSlot: number | BN;
}

/// Cross-bin swap across 2 DLMM bins of the same hub (token_a → token_b
/// via hub_token netting). Bin A and Bin B may have different curve_type.
export async function crossBinSwapIx(
  client: RadialClient,
  hub: PublicKey,
  binA: CrossBinSwapBinInfo,
  binB: CrossBinSwapBinInfo,
  args: CrossBinSwapArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binAPda] = findBinPda(hub, binA.tokenXMint, binA.index, client.programId);
  const [binBPda] = findBinPda(hub, binB.tokenXMint, binB.index, client.programId);
  const userTokenAAta = getAssociatedTokenAddressSync(binA.tokenXMint, user, true);
  const userTokenBAta = getAssociatedTokenAddressSync(binB.tokenXMint, user, true);
  const binATokenXAta = getAssociatedTokenAddressSync(binA.tokenXMint, binAPda, true);
  const binBTokenXAta = getAssociatedTokenAddressSync(binB.tokenXMint, binBPda, true);

  return await client.program.methods
    .crossBinSwap(
      new BN(args.amountIn.toString()),
      new BN(args.minAmountOut.toString()),
      new BN(args.minHubEquivalent.toString()),
      new BN(args.deadlineSlot.toString()),
    )
    .accountsPartial({
      hub,
      tokenAMint: binA.tokenXMint,
      tokenBMint: binB.tokenXMint,
      binA: binAPda,
      binB: binBPda,
      user,
      userTokenAAta,
      userTokenBAta,
      binATokenXAta,
      binBTokenXAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
    })
    .instruction();
}

// ════════════════════════════════════════════════════════════════════════════
// CPMM (curve_type=2) — Raydium-style LP token model
// ════════════════════════════════════════════════════════════════════════════

export interface InitializeCpmmBinArgs {
  amountXInit: number | BN;
  amountHubInit: number | BN;
  feeBps: number;
  baseStepBps: number;
}

/// Init CPMM bin (curve_type=2) — atomically creates:
/// - BinAccount (index = feeBps as i64, curve_type=2)
/// - CpmmExtension PDA (lp_supply ledger)
/// - per-bin LP SPL Token mint
/// - bin_token_x_ata (canonical, owner=bin PDA)
/// - mints `sqrt(x*y) - MIN_LIQUIDITY` LP shares to the creator
/// Multi-fee-tier: each (hub, token_x, feeBps) triple = a separate pool. PDA index
/// = feeBps as i64 (handler verifies `index == fee_bps as i64`).
export async function initializeCpmmBinIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  args: InitializeCpmmBinArgs,
): Promise<TransactionInstruction> {
  const creator = client.provider.wallet.publicKey;
  const index = args.feeBps;
  const [binPda] = findBinPda(hub, tokenXMint, index, client.programId);
  const [cpmmExt] = findCpmmExtPda(binPda, client.programId);
  const [lpMint] = findLpMintPda(binPda, client.programId);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const creatorLpAta = getAssociatedTokenAddressSync(lpMint, creator, true);
  const creatorTokenXAta = getAssociatedTokenAddressSync(tokenXMint, creator, true);
  const creatorHubTokenAta = getAssociatedTokenAddressSync(hubMint, creator, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .initializeCpmmBin(
      new BN(index),
      new BN(args.amountXInit.toString()),
      new BN(args.amountHubInit.toString()),
      args.feeBps,
      args.baseStepBps,
    )
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      cpmmExt,
      lpMint,
      binTokenXAta,
      creatorLpAta,
      creatorTokenXAta,
      creatorHubTokenAta,
      hubVaultTokenAta,
      creator,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      rent: SYSVAR_RENT_PUBKEY,
    })
    .instruction();
}

export interface AddLiquidityCpmmArgs {
  /// LP token amount requested by the depositor (ceiling rounding on inputs).
  lpTokenAmount: number | BN;
  /// Slippage cap: max token_x in (Raydium-faithful — depositor pays slightly more
  /// than exact pro-rata due to ceiling rounding).
  maxTokenXIn: number | BN;
  maxHubTokenIn: number | BN;
}

export async function addLiquidityCpmmIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  args: AddLiquidityCpmmArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binPda] = findBinPda(hub, tokenXMint, 0, client.programId);
  const [cpmmExt] = findCpmmExtPda(binPda, client.programId);
  const [lpMint] = findLpMintPda(binPda, client.programId);
  const userLpAta = getAssociatedTokenAddressSync(lpMint, user, true);
  const userTokenXAta = getAssociatedTokenAddressSync(tokenXMint, user, true);
  const userHubTokenAta = getAssociatedTokenAddressSync(hubMint, user, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .addLiquidityCpmm(
      new BN(args.lpTokenAmount.toString()),
      new BN(args.maxTokenXIn.toString()),
      new BN(args.maxHubTokenIn.toString()),
    )
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      cpmmExt,
      lpMint,
      user,
      userLpAta,
      userTokenXAta,
      userHubTokenAta,
      binTokenXAta,
      hubVaultTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
    })
    .instruction();
}

export interface RemoveLiquidityCpmmArgs {
  lpTokenAmount: number | BN;
  /// Slippage floor: min token_x out (Raydium-faithful — floor rounding gives
  /// slightly less than exact pro-rata).
  minTokenXOut: number | BN;
  minHubTokenOut: number | BN;
}

export async function removeLiquidityCpmmIx(
  client: RadialClient,
  hub: PublicKey,
  hubMint: PublicKey,
  tokenXMint: PublicKey,
  args: RemoveLiquidityCpmmArgs,
): Promise<TransactionInstruction> {
  const user = client.provider.wallet.publicKey;
  const [binPda] = findBinPda(hub, tokenXMint, 0, client.programId);
  const [cpmmExt] = findCpmmExtPda(binPda, client.programId);
  const [lpMint] = findLpMintPda(binPda, client.programId);
  const userLpAta = getAssociatedTokenAddressSync(lpMint, user, true);
  const userTokenXAta = getAssociatedTokenAddressSync(tokenXMint, user, true);
  const userHubTokenAta = getAssociatedTokenAddressSync(hubMint, user, true);
  const binTokenXAta = getAssociatedTokenAddressSync(tokenXMint, binPda, true);
  const hubVaultTokenAta = getAssociatedTokenAddressSync(hubMint, hub, true);

  return await client.program.methods
    .removeLiquidityCpmm(
      new BN(args.lpTokenAmount.toString()),
      new BN(args.minTokenXOut.toString()),
      new BN(args.minHubTokenOut.toString()),
    )
    .accountsPartial({
      hub,
      tokenXMint,
      hubTokenMint: hubMint,
      bin: binPda,
      cpmmExt,
      lpMint,
      user,
      userLpAta,
      userTokenXAta,
      userHubTokenAta,
      binTokenXAta,
      hubVaultTokenAta,
      tokenProgram: TOKEN_PROGRAM_ID,
    })
    .instruction();
}
