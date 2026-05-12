// React query hooks for typical read-only patterns. Each returns
// `{ data, loading, error, refresh }` plus an optional `refetchInterval` in ms.
//
// This file is NOT type-checked in this repo (react is a peer dep). Frontend devs
// get types in their project automatically. Sub-path: `@radial/sdk/react`.

import { useCallback, useEffect, useRef, useState } from "react";
import type { PublicKey } from "@solana/web3.js";
import {
  getHub,
  getBin,
  getPosition,
  getKeeper,
  getCpmmExtension,
  getVolumeTracker,
  getNativeStakeVault,
  getNativeStakeBucket,
  getKaminoVault,
  getMarginfiVault,
  getMarinadeVault,
} from "../readers";
import { findBinPda } from "../pdas";
import type {
  HubAccount,
  BinAccount,
  Position,
  Keeper,
  CpmmExtension,
  VolumeTracker,
  NativeStakeYieldVault,
  NativeStakeBucket,
  KaminoYieldVault,
  MarginfiYieldVault,
  MarinadeYieldVault,
} from "../types";
import { useRadialClient } from "./useRadialClient";

export interface QueryResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refresh: () => void;
}

export interface QueryOptions {
  /// Auto-refresh in ms. Disabled by default (manual `refresh()` only).
  /// Typical: 5000 for active swap UIs, 30000 for static positions.
  refetchInterval?: number;
  /// `false` to skip the fetch — e.g. when a dependency (PublicKey) does not yet exist.
  /// Defaults to `true`.
  enabled?: boolean;
}

/// Generic async fetch + auto-refresh + manual refresh + race-safe race condition guard.
function useAsyncQuery<T>(
  fn: (() => Promise<T | null>) | null,
  deps: React.DependencyList,
  opts: QueryOptions = {},
): QueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const reqIdRef = useRef(0);
  const enabled = opts.enabled !== false;

  const refresh = useCallback(() => {
    if (!fn || !enabled) return;
    const reqId = ++reqIdRef.current;
    setLoading(true);
    setError(null);
    fn()
      .then((result) => {
        if (reqIdRef.current === reqId) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (reqIdRef.current === reqId) {
          setError(e instanceof Error ? e : new Error(String(e)));
          setLoading(false);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    refresh();
    if (opts.refetchInterval && opts.refetchInterval > 0) {
      const handle = setInterval(refresh, opts.refetchInterval);
      return () => clearInterval(handle);
    }
    return;
  }, [refresh, opts.refetchInterval]);

  return { data, loading, error, refresh };
}

// ════════════════════════════════════════════════════════════════════════════
// Core state queries
// ════════════════════════════════════════════════════════════════════════════

export function useHub(hubMint: PublicKey | null, opts?: QueryOptions): QueryResult<HubAccount> {
  const { client } = useRadialClient();
  return useAsyncQuery<HubAccount>(
    client && hubMint ? () => getHub(client, hubMint) : null,
    [client, hubMint?.toBase58()],
    opts,
  );
}

export function useBin(
  hub: PublicKey | null,
  tokenXMint: PublicKey | null,
  index: number,
  opts?: QueryOptions,
): QueryResult<BinAccount> {
  const { client } = useRadialClient();
  return useAsyncQuery<BinAccount>(
    client && hub && tokenXMint ? () => getBin(client, hub, tokenXMint, index) : null,
    [client, hub?.toBase58(), tokenXMint?.toBase58(), index],
    opts,
  );
}

/// Reads the Position for the currently connected wallet (from useRadialClient).
/// Returns `null` if the wallet is disconnected or the user has no position in the bin yet.
export function usePosition(
  hub: PublicKey | null,
  tokenXMint: PublicKey | null,
  binIndex: number,
  opts?: QueryOptions,
): QueryResult<Position> {
  const { client, publicKey } = useRadialClient();
  return useAsyncQuery<Position>(
    client && publicKey && hub && tokenXMint
      ? () => {
          const [binPda] = findBinPda(hub, tokenXMint, binIndex, client.programId);
          return getPosition(client, publicKey, binPda);
        }
      : null,
    [client, publicKey?.toBase58(), hub?.toBase58(), tokenXMint?.toBase58(), binIndex],
    opts,
  );
}

export function useCpmmExtension(
  bin: PublicKey | null,
  opts?: QueryOptions,
): QueryResult<CpmmExtension> {
  const { client } = useRadialClient();
  return useAsyncQuery<CpmmExtension>(
    client && bin ? () => getCpmmExtension(client, bin) : null,
    [client, bin?.toBase58()],
    opts,
  );
}

export function useKeeper(
  hub: PublicKey | null,
  authority: PublicKey | null,
  opts?: QueryOptions,
): QueryResult<Keeper> {
  const { client } = useRadialClient();
  return useAsyncQuery<Keeper>(
    client && hub && authority ? () => getKeeper(client, hub, authority) : null,
    [client, hub?.toBase58(), authority?.toBase58()],
    opts,
  );
}

export function useVolumeTracker(
  hub: PublicKey | null,
  opts?: QueryOptions,
): QueryResult<VolumeTracker> {
  const { client } = useRadialClient();
  return useAsyncQuery<VolumeTracker>(
    client && hub ? () => getVolumeTracker(client, hub) : null,
    [client, hub?.toBase58()],
    opts,
  );
}

// ════════════════════════════════════════════════════════════════════════════
// Yield vault queries
// ════════════════════════════════════════════════════════════════════════════

export function useKaminoVault(
  mint: PublicKey | null,
  vaultIndex: number,
  opts?: QueryOptions,
): QueryResult<KaminoYieldVault> {
  const { client } = useRadialClient();
  return useAsyncQuery<KaminoYieldVault>(
    client && mint ? () => getKaminoVault(client, mint, vaultIndex) : null,
    [client, mint?.toBase58(), vaultIndex],
    opts,
  );
}

export function useMarginfiVault(
  mint: PublicKey | null,
  vaultIndex: number,
  opts?: QueryOptions,
): QueryResult<MarginfiYieldVault> {
  const { client } = useRadialClient();
  return useAsyncQuery<MarginfiYieldVault>(
    client && mint ? () => getMarginfiVault(client, mint, vaultIndex) : null,
    [client, mint?.toBase58(), vaultIndex],
    opts,
  );
}

export function useMarinadeVault(
  mint: PublicKey | null,
  vaultIndex: number,
  opts?: QueryOptions,
): QueryResult<MarinadeYieldVault> {
  const { client } = useRadialClient();
  return useAsyncQuery<MarinadeYieldVault>(
    client && mint ? () => getMarinadeVault(client, mint, vaultIndex) : null,
    [client, mint?.toBase58(), vaultIndex],
    opts,
  );
}

export function useNativeStakeVault(
  hub: PublicKey | null,
  opts?: QueryOptions,
): QueryResult<NativeStakeYieldVault> {
  const { client } = useRadialClient();
  return useAsyncQuery<NativeStakeYieldVault>(
    client && hub ? () => getNativeStakeVault(client, hub) : null,
    [client, hub?.toBase58()],
    opts,
  );
}

export function useNativeStakeBucket(
  vault: PublicKey | null,
  bucketIndex: number,
  opts?: QueryOptions,
): QueryResult<NativeStakeBucket> {
  const { client } = useRadialClient();
  return useAsyncQuery<NativeStakeBucket>(
    client && vault ? () => getNativeStakeBucket(client, vault, bucketIndex) : null,
    [client, vault?.toBase58(), bucketIndex],
    opts,
  );
}
