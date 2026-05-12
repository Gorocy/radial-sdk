// Browser-safe public SDK surface. This is what the frontend imports.
//
// Frontend usage:
// ```ts
// import { RadialClient, user, admin, keeper, findHubPda } from "@radial/sdk";
// import { useConnection, useAnchorWallet } from "@solana/wallet-adapter-react";
//
// const { connection } = useConnection();
// const wallet = useAnchorWallet();
// const client = RadialClient.fromWallet(connection, wallet!);
//
// const ix = await user.swapInBinIx(client, hub, hubMint, tokenXMint, 0, {
//   amountIn: 1_000_000, side: 0, minAmountOut: 950_000,
//   deadlineSlot: (await connection.getSlot()) + 100,
// });
// const sig = await wallet!.sendTransaction(new Transaction().add(ix), connection);
// ```
//
// Node CLI (scripts): import `getProvider` from `@radial/sdk/node`
// — ONLY in a Node environment (loadWallet uses fs/os/path).
// Then call `RadialClient.fromProvider(getProvider())`.

export type { RadialDex } from "./idl/radial_dex";

export {
  RadialClient,
  type RadialProgram,
  type RadialWallet,
  type RadialClientOptions,
} from "./client";

export {
  DEFAULT_PROGRAM_ID,
  resolveRpcUrl,
  makeConnection,
  resolveProgramId,
  // Legacy aliases — kept for existing scripts
  getRpcUrl,
  getConnection,
  getProgramId,
} from "./connection";

export * from "./pdas";
export * from "./types";
export * from "./readers";

export * as admin from "./admin";
export * as user from "./user";
export * as keeper from "./keeper";
