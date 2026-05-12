import { PublicKey } from "@solana/web3.js";
import BN from "bn.js";

// === On-chain seeds (constants.rs source-of-truth) ===
export const HUB_SEED = Buffer.from("hub");
export const BIN_SEED = Buffer.from("bin");
export const KEEPER_SEED = Buffer.from("keeper");
export const POSITION_SEED = Buffer.from("position");
export const VOLUME_SEED = Buffer.from("volume");
export const CPMM_EXT_SEED = Buffer.from("cpmm_ext");
export const LP_MINT_SEED = Buffer.from("lp_mint");
export const KAMINO_YIELD_SEED = Buffer.from("kamino_yield");
export const MARGINFI_YIELD_SEED = Buffer.from("marginfi_yield");
export const MARINADE_YIELD_SEED = Buffer.from("marinade_yield");
export const NATIVE_STAKE_YIELD_SEED = Buffer.from("native_stake_yield");
export const NATIVE_STAKE_BUCKET_SEED = Buffer.from("native_stake_bucket");
export const NATIVE_STAKE_ACCOUNT_SEED = Buffer.from("native_stake_account");

const i64Le = (n: number | BN | bigint): Buffer => {
  const bn = BN.isBN(n) ? (n as BN) : new BN(n.toString());
  return bn.toTwos(64).toArrayLike(Buffer, "le", 8);
};

const u32Le = (n: number): Buffer => {
  const buf = Buffer.alloc(4);
  buf.writeUInt32LE(n, 0);
  return buf;
};

// === Hub ===
export function findHubPda(mint: PublicKey, programId: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([HUB_SEED, mint.toBuffer()], programId);
}

// === DLMM / CPMM bin ===
// On-chain seeds: [BIN_SEED, hub, token_x_mint, bin.index.to_le_bytes()] (i64 LE).
export function findBinPda(
  hub: PublicKey,
  tokenXMint: PublicKey,
  index: number | BN | bigint,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [BIN_SEED, hub.toBuffer(), tokenXMint.toBuffer(), i64Le(index)],
    programId,
  );
}

// === Position (LP share ledger per (user, bin) — DLMM curve_type=0,1) ===
// On-chain seeds: [POSITION_SEED, user, bin].
export function findPositionPda(
  user: PublicKey,
  bin: PublicKey,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [POSITION_SEED, user.toBuffer(), bin.toBuffer()],
    programId,
  );
}

// === Keeper (whitelist entry per (hub, authority)) ===
export function findKeeperPda(
  hub: PublicKey,
  keeperAuthority: PublicKey,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [KEEPER_SEED, hub.toBuffer(), keeperAuthority.toBuffer()],
    programId,
  );
}

// === CPMM extension (per bin curve_type=2) ===
export function findCpmmExtPda(bin: PublicKey, programId: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([CPMM_EXT_SEED, bin.toBuffer()], programId);
}

// === Per-bin LP mint (CPMM curve_type=2) ===
export function findLpMintPda(bin: PublicKey, programId: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([LP_MINT_SEED, bin.toBuffer()], programId);
}

// === Volume tracker (per hub) ===
export function findVolumeTrackerPda(hub: PublicKey, programId: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([VOLUME_SEED, hub.toBuffer()], programId);
}

// === Yield vaults (kamino / marginfi / marinade) ===
// On-chain seeds: [<PROTOCOL>_YIELD_SEED, mint, [vault_index]].
export function findKaminoVaultPda(
  mint: PublicKey,
  vaultIndex: number,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [KAMINO_YIELD_SEED, mint.toBuffer(), Buffer.from([vaultIndex])],
    programId,
  );
}

export function findMarginfiVaultPda(
  mint: PublicKey,
  vaultIndex: number,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [MARGINFI_YIELD_SEED, mint.toBuffer(), Buffer.from([vaultIndex])],
    programId,
  );
}

export function findMarinadeVaultPda(
  mint: PublicKey,
  vaultIndex: number,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [MARINADE_YIELD_SEED, mint.toBuffer(), Buffer.from([vaultIndex])],
    programId,
  );
}

// === Native stake (Stage 17 — bucket model) ===
// On-chain seeds: [NATIVE_STAKE_YIELD_SEED, hub] (singleton per hub).
export function findNativeStakeVaultPda(
  hub: PublicKey,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [NATIVE_STAKE_YIELD_SEED, hub.toBuffer()],
    programId,
  );
}

// On-chain seeds: [NATIVE_STAKE_BUCKET_SEED, vault, bucket_index_le_bytes] (u32 LE).
export function findNativeStakeBucketPda(
  vault: PublicKey,
  bucketIndex: number,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [NATIVE_STAKE_BUCKET_SEED, vault.toBuffer(), u32Le(bucketIndex)],
    programId,
  );
}

// On-chain seeds: [NATIVE_STAKE_ACCOUNT_SEED, vault, bucket_index_le_bytes] (u32 LE).
// This is the PDA for a Solana stake account owned by the Stake Program — owner: vault PDA.
export function findNativeStakeAccountPda(
  vault: PublicKey,
  bucketIndex: number,
  programId: PublicKey,
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [NATIVE_STAKE_ACCOUNT_SEED, vault.toBuffer(), u32Le(bucketIndex)],
    programId,
  );
}
