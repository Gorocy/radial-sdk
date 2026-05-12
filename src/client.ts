// Browser-safe RadialClient. The constructor takes an injected wallet + connection
// (frontend wallet adapter pattern). For Node CLI use, build the provider via
// `getProvider()` from `@radial/sdk/node` and pass `RadialClient.fromProvider(...)`.

import * as anchor from "@coral-xyz/anchor";
import { Connection, PublicKey } from "@solana/web3.js";
import idl from "./idl/radial_dex.json";
import type { RadialDex } from "./idl/radial_dex";
import { resolveProgramId } from "./connection";

export type RadialProgram = anchor.Program<RadialDex>;

/// Minimal wallet interface compatible with anchor.Wallet and @solana/wallet-adapter
/// `AnchorWallet`. Frontend gets this from the `useAnchorWallet()` hook.
export interface RadialWallet {
  publicKey: PublicKey;
  signTransaction<T extends anchor.web3.Transaction | anchor.web3.VersionedTransaction>(
    tx: T,
  ): Promise<T>;
  signAllTransactions<T extends anchor.web3.Transaction | anchor.web3.VersionedTransaction>(
    txs: T[],
  ): Promise<T[]>;
}

export interface RadialClientOptions {
  /// Pre-built AnchorProvider. If provided, `connection`+`wallet` are ignored.
  provider?: anchor.AnchorProvider;
  /// Connection — required if no `provider`. Frontend: `useConnection()`.
  connection?: Connection;
  /// Wallet adapter — required if no `provider`. Frontend: `useAnchorWallet()`.
  wallet?: RadialWallet;
  /// Override program ID (default: hardcoded mainnet/devnet ID or PROGRAM_ID env).
  programId?: PublicKey | string;
  /// Commitment for the provider (default: "confirmed").
  commitment?: anchor.web3.Commitment;
}

export class RadialClient {
  readonly program: RadialProgram;
  readonly provider: anchor.AnchorProvider;
  readonly programId: PublicKey;

  constructor(opts: RadialClientOptions = {}) {
    if (opts.provider) {
      this.provider = opts.provider;
    } else {
      if (!opts.connection || !opts.wallet) {
        throw new Error(
          "RadialClient: pass either `provider` OR both `connection` + `wallet`.",
        );
      }
      this.provider = new anchor.AnchorProvider(opts.connection, opts.wallet as anchor.Wallet, {
        commitment: opts.commitment ?? "confirmed",
      });
    }
    this.programId = resolveProgramId(opts.programId);
    this.program = new anchor.Program<RadialDex>(idl as RadialDex, this.provider);
  }

  /// Frontend factory: pass connection + wallet adapter (from
  /// `@solana/wallet-adapter-react::useConnection()` + `useAnchorWallet()`).
  static fromWallet(
    connection: Connection,
    wallet: RadialWallet,
    programId?: PublicKey | string,
  ): RadialClient {
    return new RadialClient({ connection, wallet, programId });
  }

  /// Frontend factory with a ready-made provider.
  static fromProvider(
    provider: anchor.AnchorProvider,
    programId?: PublicKey | string,
  ): RadialClient {
    return new RadialClient({ provider, programId });
  }

}
