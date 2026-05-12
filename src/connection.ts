// Browser-safe connection helpers. NO Node `fs`/`os`/`path` imports — use
// `node-wallet.ts` for CLI/scripts that need filesystem access.

import { Connection, PublicKey } from "@solana/web3.js";

export const DEFAULT_PROGRAM_ID = new PublicKey(
  "GDfGSEUJmPbKrchRhEvbGxfiEBndPrxwhpjRGtvAg45Z",
);

const CLUSTER_RPC: Record<string, string> = {
  localnet: "http://127.0.0.1:8899",
  devnet: "https://api.devnet.solana.com",
  "mainnet-beta": "https://api.mainnet-beta.solana.com",
  mainnet: "https://api.mainnet-beta.solana.com",
};

/// Resolve RPC URL — `cluster` may be a known name (localnet/devnet/mainnet)
/// or directly a http(s)://… URL. In the browser, call explicitly; Node can
/// read `process.env.CLUSTER` as a fallback (defensively guarded).
export function resolveRpcUrl(cluster?: string): string {
  const fromEnv =
    typeof process !== "undefined" && process.env ? process.env.CLUSTER : undefined;
  const target = cluster ?? fromEnv ?? "localnet";
  if (target.startsWith("http")) return target;
  return CLUSTER_RPC[target] ?? CLUSTER_RPC.localnet;
}

/// Create a `Connection` for the given cluster + commitment.
/// Frontend: pass cluster explicitly (`"mainnet"` / your custom RPC URL).
/// Node CLI: no args + `CLUSTER` env var.
export function makeConnection(
  cluster?: string,
  commitment: "processed" | "confirmed" | "finalized" = "confirmed",
): Connection {
  return new Connection(resolveRpcUrl(cluster), commitment);
}

/// Resolve program ID — `programId` may be passed explicitly. Fallback:
/// `process.env.PROGRAM_ID` (Node) → hardcoded `DEFAULT_PROGRAM_ID`.
export function resolveProgramId(programId?: PublicKey | string): PublicKey {
  if (programId instanceof PublicKey) return programId;
  if (typeof programId === "string") return new PublicKey(programId);
  if (typeof process !== "undefined" && process.env && process.env.PROGRAM_ID) {
    return new PublicKey(process.env.PROGRAM_ID);
  }
  return DEFAULT_PROGRAM_ID;
}

// ── Legacy shim API (backward compat for existing scripts) ──────────────────

/// @deprecated Use `resolveRpcUrl(cluster)` with an explicit cluster argument.
export function getRpcUrl(): string {
  return resolveRpcUrl();
}

/// @deprecated Use `makeConnection(cluster, commitment)`.
export function getConnection(
  commitment: "processed" | "confirmed" | "finalized" = "confirmed",
): Connection {
  return makeConnection(undefined, commitment);
}

/// @deprecated Use `resolveProgramId(programId)`.
export function getProgramId(): PublicKey {
  return resolveProgramId();
}
