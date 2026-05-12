# Radial DEX TypeScript SDK

Browser-safe SDK for Radial Market Maker — a Solana DEX with star topology (every token pairs only with SOL, cross-swaps via virtual netting on a shared ledger).

**Status:** pre-mainnet (Q1 2027 target). Synced with the current on-chain contract (post-Stage 17 + CPMM). 39 instructions, 11 state accounts.

**Program ID (mainnet target):** `GDfGSEUJmPbKrchRhEvbGxfiEBndPrxwhpjRGtvAg45Z`

## Installation

```sh
npm install github:Gorocy/radial-sdk
# or
yarn add github:Gorocy/radial-sdk
# or pin a specific commit / tag
npm install github:Gorocy/radial-sdk#v0.1.0
```

Peer dependencies (install in your frontend / Node project):

```sh
npm install @coral-xyz/anchor @solana/web3.js @solana/spl-token bn.js
# Optional, only for React hooks:
npm install @solana/wallet-adapter-react react
```

## Root provider (optional)

Wrap your app once in `<RadialProvider>` to set default `programId` / `commitment` — every hook in the tree reads them from context:

```tsx
import { RadialProvider } from "@radial/sdk/react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";

<ConnectionProvider endpoint={rpcUrl}>
  <WalletProvider wallets={wallets} autoConnect>
    <RadialProvider programId={MY_PROGRAM_ID} commitment="confirmed">
      <App />
    </RadialProvider>
  </WalletProvider>
</ConnectionProvider>
```

Without a provider, hooks fall back to `DEFAULT_PROGRAM_ID` (mainnet) and commitment `"confirmed"`.

## Quickstart — wallet adapter

Shortest path (with the bundled hook):

```tsx
import { useRadialClient } from "@radial/sdk/react";
import { user } from "@radial/sdk";
import { useConnection } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";

function SwapButton() {
  const { client } = useRadialClient();
  const { connection } = useConnection();
  if (!client) return <button>Connect wallet</button>;

  async function handleSwap() {
    const ix = await user.swapInBinIx(client, hubPda, hubMint, tokenXMint, 0, {
      amountIn: 1_000_000,                   // 1 token_x (decimals=6)
      side: 0,                               // 0 = token_x → hub_token
      minAmountOut: 950_000,                 // 5% slippage tolerance
      deadlineSlot: (await connection.getSlot()) + 100,
    });
    const sig = await client.provider.sendAndConfirm(new Transaction().add(ix));
    console.log("Swap sig:", sig);
  }

  return <button onClick={handleSwap}>Swap</button>;
}
```

Or manually without React:

```ts
import { RadialClient, user } from "@radial/sdk";
const client = RadialClient.fromWallet(connection, walletAdapter);
const ix = await user.swapInBinIx(client, hubPda, hubMint, tokenXMint, 0, { ... });
```

## React query hooks

For read-only patterns (display state, polling) — zero boilerplate, auto-refresh, race-safe:

```tsx
import { useHub, useBin, usePosition, useCpmmExtension } from "@radial/sdk/react";

function PoolDisplay({ hubMint, tokenXMint, binIndex = 0 }) {
  const { data: hub, loading: hubLoading } = useHub(hubMint, { refetchInterval: 30_000 });
  const { data: bin } = useBin(hubPda, tokenXMint, binIndex, { refetchInterval: 5_000 });
  const { data: position } = usePosition(hubPda, tokenXMint, binIndex);  // current wallet's

  if (hubLoading || !bin) return <Spinner />;

  return (
    <div>
      <p>Hub vault: {hub?.vaultBalance.toString()}</p>
      <p>Bin curve: {bin.curveType}, fee: {bin.feeBps} bps</p>
      <p>Position: {position?.liquidityShare.toString() ?? "—"}</p>
    </div>
  );
}
```

Each hook returns `{ data, loading, error, refresh }` plus an optional `refetchInterval`. Race-condition safe (stale requests cancelled on dep change).

Available queries: `useHub`, `useBin`, `usePosition`, `useCpmmExtension`, `useKeeper`, `useVolumeTracker`, `useKaminoVault`, `useMarginfiVault`, `useMarinadeVault`, `useNativeStakeVault`, `useNativeStakeBucket`.

## API layers

```ts
import { admin, user, keeper, /* PDA helpers */ findHubPda } from "@radial/sdk";
```

### `user.*` — instructions for traders / LPs

| Function | Purpose |
|---|---|
| `swapInBinIx(client, hub, hubMint, tokenXMint, binIndex, args)` | Swap inside a single DLMM bin (token_x ↔ hub_token). `args.deadlineSlot` required (MEV protection). |
| `crossBinSwapIx(client, hub, binA, binB, args)` | Token A → Token B through 2 bins (virtual hub-token netting). |
| `addLiquidityIx(client, hub, hubMint, tokenXMint, binIndex, args)` | LP into a DLMM bin (curve_type 0 or 1). Position PDA `init_if_needed`. |
| `removeLiquidityIx(client, hub, hubMint, tokenXMint, binIndex, args)` | Burn a portion of the Position. |
| `initializeCpmmBinIx(client, hub, hubMint, tokenXMint, args)` | Atomic init of a CPMM pool (curve_type 2, Raydium-style). |
| `addLiquidityCpmmIx`, `removeLiquidityCpmmIx` | CPMM LP token mint/burn with ceiling/floor rounding. |

### `admin.*` — protocol owner

| Function | Purpose |
|---|---|
| `initializeIx(client, args)` | Init hub PDA + volume tracker. **The SDK consumer must then create `hub_vault_token_ata` (canonical ATA owned by the hub PDA) off-chain.** |
| `initializeDlmmBinIx(...)` | Create a DLMM bin (curve_type 0/1, fee_bps, base_step, initial_price). |
| `proposeAdminIx` / `acceptAdminIx` | 2-step admin transfer (Stage 15). |
| `addKeeperIx` / `removeKeeperIx` | Keeper whitelist (Stage 17). |
| `setPausedIx` | Emergency-pause user-facing instructions. |
| `adminWithdrawPolpIx` | Withdraw from the protocol pool balance. |
| `registerKaminoVaultIx` / `Marginfi` / `Marinade` / `NativeStakeVault` | Register yield adapters. |

### `keeper.*` — automation

| Function | Purpose |
|---|---|
| `keeperRebalanceIx` | Refresh hub volume + reserves accounting (whitelisted only). |
| `yieldDepositIx` / `yieldWithdrawIx` | Route idle hub SOL into/out of a yield protocol. |
| `claimYieldExternalIx` | Claim accrued yield → `hub.protocol_pool_balance`. |
| `stakeCreateBucketIx` / `stakeDeactivateBucketIx` / `stakeWithdrawBucketIx` | Native-stake bucket lifecycle. |
| `syncNativeStakeIx` | Sync vault accounting from current stake balances. |
| `sync*VaultBalanceIx` + `reconcile*BalanceIx` | Per-protocol balance sync (Kamino/Marginfi/Marinade). |

## Readers

```ts
import { getHub, getBin, getPosition, getCpmmExtension } from "@radial/sdk";

const hub = await getHub(client, hubMint);
console.log("Vault:", hub.vaultBalance.toString(), "Idle:", hub.idleBalance.toString());

const bin = await getBin(client, hubPda, tokenXMint, 0);
console.log("Curve:", bin.curveType, "Fee bps:", bin.feeBps);

const position = await getPosition(client, wallet.publicKey, binPda); // null if no LP
```

## PDA helpers

```ts
import {
  findHubPda,
  findBinPda,
  findPositionPda,
  findCpmmExtPda,
  findLpMintPda,
  findKeeperPda,
  findNativeStakeVaultPda,
  findNativeStakeBucketPda,
} from "@radial/sdk";

const [hubPda] = findHubPda(hubMint, client.programId);
const [binPda] = findBinPda(hubPda, tokenXMint, 0, client.programId);
//                                  ^^^^^^^^^^^ BIN_SEED contains token_x_mint (Stage 14+)
```

## Gotchas

### 1. `hub_vault_token_ata` must be created separately after `initialize`

`initialize` creates only the hub PDA + volume tracker. **The SDK consumer must create the hub vault ATA** (canonical ATA with `owner = hubPda`):

```ts
import { createAssociatedTokenAccountInstruction, getAssociatedTokenAddressSync } from "@solana/spl-token";

const hubVaultAta = getAssociatedTokenAddressSync(hubMint, hubPda, /* allowOwnerOffCurve */ true);
const createIx = createAssociatedTokenAccountInstruction(
  wallet.publicKey,       // payer
  hubVaultAta,
  hubPda,                 // owner is a PDA, so allowOwnerOffCurve=true
  hubMint,
);
// Add to the same tx as initializeIx — atomic init.
```

### 2. `deadlineSlot` is required for `swapInBin` and `crossBinSwap`

```ts
deadlineSlot: (await connection.getSlot()) + 100   // ~40 s deadline
```

Without it the instruction reverts with `TxTooOld` immediately. MEV defense — any tx waiting in the mempool past the deadline is dropped.

### 3. `BIN_SEED` includes `token_x_mint` (changed in Stage 14)

All `findBinPda` calls in the current SDK take 4 arguments: `(hub, tokenXMint, index, programId)`. The old 3-arg signature is gone.

### 4. Pre-fetch `curve_type` before `add_liquidity`

DLMM bins (curve_type 0/1) use `addLiquidityIx`. CPMM bins (curve_type 2) require `addLiquidityCpmmIx` (different signature — LP token mint!). The SDK doesn't validate — calling the wrong function returns `InvalidCurveType` from on-chain.

```ts
const bin = await getBin(client, hubPda, tokenXMint, 0);
if (bin.curveType === 2) {
  // CPMM
} else {
  // DLMM
}
```

### 5. CPMM bins hardcode `index = 0`

All CPMM wrappers (`initializeCpmmBin`, `addLiquidityCpmm`, `removeLiquidityCpmm`) internally use `index = 0` — CPMM is one-pool-per-(hub, token_x_mint) per Raydium semantics.

## Contract architecture (TL;DR)

```
HubAccount (per mint)        BinAccount (per (hub, token_x_mint, index))
├─ vault_balance (yield)     ├─ curve_type: 0|1|2
├─ idle_balance (buffer)     ├─ fee_bps, base_step_bps
├─ protocol_pool_balance     ├─ price (curve_type 0 only)
├─ paused, pending_admin     ├─ hub_token_balance (ledger)
└─ ...                       └─ total_liquidity (Σ positions)

Position (per (user, bin))        CpmmExtension (per CPMM bin)
└─ liquidity_share: u128          ├─ lp_mint: Pubkey
                                  └─ lp_supply: u128 (== lp_mint.supply)
```

- **DLMM bins (curve_type 0/1):** LP tracked via per-(user, bin) PositionAccount. Add/remove liquidity manipulates `liquidity_share`.
- **CPMM bins (curve_type 2):** Per-bin SPL Token LP mint. User holds LP tokens in their own ATA, transferable (like Raydium).

## Connection / program ID

```ts
import { makeConnection, resolveProgramId, DEFAULT_PROGRAM_ID } from "@radial/sdk";

const connection = makeConnection("mainnet", "confirmed");
//                                  ^^^^^^^ "localnet" | "devnet" | "mainnet" | full http URL

// Override program ID for devnet / local deploy:
const client = RadialClient.fromWallet(connection, wallet, "YourProgramIdHere");
```

`DEFAULT_PROGRAM_ID` = `GDfGSEUJmPbKrchRhEvbGxfiEBndPrxwhpjRGtvAg45Z`.

## Node CLI usage (scripts)

Import `loadWallet` / `getProvider` from `./node-wallet` — **not from the main entry** (it contains `fs` / `os` and would break in the browser):

```ts
import { RadialClient } from "@radial/sdk";
import { loadWallet, getProvider } from "@radial/sdk/node";   // sub-path entry

// In a Node CLI:
const client = RadialClient.fromProvider(getProvider());
```

Note: there is no synchronous `RadialClient.load()` — ESM does not allow lazy
`require()` of a Node-only module from a browser-safe entry. Always use
`fromProvider(getProvider())` in Node CLIs.

## State account types

```ts
import type {
  HubAccount, BinAccount, Position, Keeper, CpmmExtension,
  VolumeTracker, KaminoYieldVault, MarginfiYieldVault, MarinadeYieldVault,
  NativeStakeYieldVault, NativeStakeBucket,
} from "@radial/sdk";
```

All defer to `IdlAccounts<RadialDex>` — types automatically refresh when the IDL is rebuilt (`anchor build` + copy into `app/src/idl/`).

## Scripts (Node CLI)

```sh
yarn init-hub          # initialize a hub PDA
yarn show-state        # snapshot hub + buckets + volume
yarn keeper            # keeper rebalance loop (15 s tick)
yarn test:smoke        # end-to-end TS smoke test against localnet
```
