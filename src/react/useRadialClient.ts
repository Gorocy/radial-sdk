// React hook for integrating the Radial SDK with @solana/wallet-adapter-react.
//
// This file is NOT type-checked in this repo (react/wallet-adapter are peer deps).
// A frontend dev who has wallet-adapter installed gets full types in their
// project. Sub-path entry: `import { useRadialClient } from "@radial/sdk/react"`.

import { useMemo } from "react";
import { useConnection, useAnchorWallet } from "@solana/wallet-adapter-react";
import type { PublicKey } from "@solana/web3.js";
import { RadialClient } from "../client";
import { useRadialContext } from "./RadialProvider";

export interface UseRadialClientOptions {
  /// Override program ID — defaults to `DEFAULT_PROGRAM_ID` or `process.env.PROGRAM_ID`.
  programId?: PublicKey | string;
  /// Commitment for the AnchorProvider (default: "confirmed").
  commitment?: "processed" | "confirmed" | "finalized";
}

export interface UseRadialClientResult {
  /// `null` when the wallet is not connected — components must branch on this.
  client: RadialClient | null;
  /// Wallet pubkey or `null` (shorter alias instead of `client?.provider.wallet.publicKey`).
  publicKey: PublicKey | null;
}

/// Memoized RadialClient bound to the current wallet + connection. Returns `null`
/// for `client` if the wallet is not connected — UI must handle this.
///
/// Usage:
/// ```tsx
/// const { client, publicKey } = useRadialClient();
/// if (!client) return <ConnectWalletButton />;
///
/// const ix = await user.swapInBinIx(client, hub, hubMint, tokenXMint, 0, {...});
/// ```
///
/// The hook re-creates `client` only when `connection`, `wallet`, or `programId`
/// changes — safe to use in `useEffect` deps.
export function useRadialClient(opts: UseRadialClientOptions = {}): UseRadialClientResult {
  const { connection } = useConnection();
  const wallet = useAnchorWallet();
  const ctx = useRadialContext();
  const programId = opts.programId ?? ctx.programId;
  const commitment = opts.commitment ?? ctx.commitment ?? "confirmed";

  return useMemo(() => {
    if (!wallet) return { client: null, publicKey: null };
    const client = RadialClient.fromWallet(connection, wallet, programId);
    return { client, publicKey: wallet.publicKey };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connection, wallet, programId, commitment]);
}

/// Convenience alias when you only need the client itself (throws if the wallet
/// is disconnected — use in components that already guard the connection).
export function useRadialClientStrict(opts: UseRadialClientOptions = {}): RadialClient {
  const { client } = useRadialClient(opts);
  if (!client) {
    throw new Error("useRadialClientStrict: wallet not connected");
  }
  return client;
}
