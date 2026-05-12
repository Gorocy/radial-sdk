// Node-only filesystem wallet loader. Do NOT import from a frontend app —
// it pulls in `fs`/`os`/`path` which browser bundlers reject.
//
// Frontend: use wallet-adapter (`@solana/wallet-adapter-react`) and pass an
// `AnchorProvider` to `new RadialClient({ provider })`.

import * as anchor from "@coral-xyz/anchor";
import { Keypair } from "@solana/web3.js";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { makeConnection } from "./connection";

/// Load a Keypair from a local JSON file (Solana CLI format).
export function loadWallet(walletPath?: string): Keypair {
  const resolved = (walletPath ?? process.env.WALLET_PATH ?? "~/.config/solana/id.json").replace(
    "~",
    os.homedir(),
  );
  const secret = JSON.parse(fs.readFileSync(path.resolve(resolved), "utf-8"));
  return Keypair.fromSecretKey(Uint8Array.from(secret));
}

/// Make a Node-side AnchorProvider — uses loadWallet() + env-based connection.
/// Frontend does NOT use this.
export function getProvider(cluster?: string): anchor.AnchorProvider {
  const wallet = new anchor.Wallet(loadWallet());
  return new anchor.AnchorProvider(makeConnection(cluster), wallet, {
    commitment: "confirmed",
  });
}
