/**
 * Minimal React component showing Radial SDK integration with wallet-adapter.
 * Copy as a template into your frontend repo and adapt the UX.
 *
 * Requirements (consumer side):
 *   - @solana/wallet-adapter-react configured (ConnectionProvider + WalletProvider)
 *   - @radial/sdk installed (or workspace link)
 *   - Buffer polyfill (if you use Vite — see the vite.config.ts snippet below)
 */

import { useConnection, useAnchorWallet } from "@solana/wallet-adapter-react";
import { PublicKey, Transaction } from "@solana/web3.js";
import { useCallback, useEffect, useState } from "react";
import { RadialClient, user, getBin, findBinPda, type BinAccount } from "@radial/sdk";

interface SwapPanelProps {
  /// Hub mint (e.g. wSOL on mainnet)
  hubMint: PublicKey;
  /// Token X mint of the pair (e.g. BONK)
  tokenXMint: PublicKey;
  /// Hub PDA — derive once in the parent component
  hubPda: PublicKey;
  /// Bin index (typically 0 for single-bin pools)
  binIndex?: number;
}

export function SwapPanel({ hubMint, tokenXMint, hubPda, binIndex = 0 }: SwapPanelProps) {
  const { connection } = useConnection();
  const wallet = useAnchorWallet();
  const [bin, setBin] = useState<BinAccount | null>(null);
  const [amountIn, setAmountIn] = useState("");
  const [side, setSide] = useState<0 | 1>(0);   // 0 = token_x → hub, 1 = hub → token_x
  const [slippageBps, setSlippageBps] = useState(50);  // 0.5%
  const [loading, setLoading] = useState(false);
  const [lastSig, setLastSig] = useState<string | null>(null);

  // Pre-fetch bin state — to show the user price, fee_bps, curve_type
  useEffect(() => {
    if (!wallet) return;
    const client = RadialClient.fromWallet(connection, wallet);
    getBin(client, hubPda, tokenXMint, binIndex)
      .then(setBin)
      .catch(() => setBin(null));
  }, [connection, wallet, hubPda, tokenXMint, binIndex]);

  const handleSwap = useCallback(async () => {
    if (!wallet || !bin || !amountIn) return;
    setLoading(true);
    setLastSig(null);

    try {
      const client = RadialClient.fromWallet(connection, wallet);

      // Output quote — in a real app use actual pricing math (depends on curve_type).
      // For curve_type=0 (ConstantPrice): out = in * price * (10000 - fee_bps) / 10000.
      // Simplified here: assume 1:1 and rely on slippage protection via minAmountOut.
      const amountInBig = BigInt(amountIn);
      const minAmountOut = (amountInBig * BigInt(10_000 - slippageBps)) / 10_000n;

      const slot = await connection.getSlot();
      const ix = await user.swapInBinIx(client, hubPda, hubMint, tokenXMint, binIndex, {
        amountIn: amountInBig.toString(),
        side,
        minAmountOut: minAmountOut.toString(),
        deadlineSlot: slot + 100,            // ~40s deadline (slot time ~400ms)
      });

      const tx = new Transaction().add(ix);
      const sig = await wallet.signTransaction(tx).then((signed) =>
        connection.sendRawTransaction(signed.serialize()),
      );
      await connection.confirmTransaction(sig, "confirmed");
      setLastSig(sig);
    } catch (e) {
      console.error("Swap failed:", e);
      alert(`Swap failed: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setLoading(false);
    }
  }, [wallet, connection, bin, amountIn, side, slippageBps, hubPda, hubMint, tokenXMint, binIndex]);

  if (!wallet) return <div>Connect wallet</div>;
  if (!bin) return <div>Loading bin…</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 360 }}>
      <header>
        <h3>Swap</h3>
        <small>
          Curve: {bin.curveType === 0 ? "ConstantPrice" : bin.curveType === 1 ? "ConstantProduct" : "CPMM"}
          {" · "}Fee: {bin.feeBps} bps
          {" · "}Status: {bin.status === 0 ? "active" : "paused"}
        </small>
      </header>

      <label>
        Side:
        <select value={side} onChange={(e) => setSide(Number(e.target.value) as 0 | 1)}>
          <option value={0}>token_x → hub_token</option>
          <option value={1}>hub_token → token_x</option>
        </select>
      </label>

      <label>
        Amount in (raw units, no decimals):
        <input value={amountIn} onChange={(e) => setAmountIn(e.target.value)} />
      </label>

      <label>
        Slippage (bps):
        <input
          type="number"
          value={slippageBps}
          onChange={(e) => setSlippageBps(Number(e.target.value))}
        />
      </label>

      <button onClick={handleSwap} disabled={loading || !amountIn}>
        {loading ? "Swapping…" : "Swap"}
      </button>

      {lastSig && (
        <small>
          ✓ Confirmed:{" "}
          <a href={`https://solscan.io/tx/${lastSig}`} target="_blank" rel="noreferrer">
            {lastSig.slice(0, 8)}…
          </a>
        </small>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * Vite config snippet (vite.config.ts) — Solana SDK requires a Buffer polyfill:
 *
 *   import { defineConfig } from "vite";
 *   import react from "@vitejs/plugin-react";
 *   import { nodePolyfills } from "vite-plugin-node-polyfills";
 *
 *   export default defineConfig({
 *     plugins: [
 *       react(),
 *       nodePolyfills({ globals: { Buffer: true } }),
 *     ],
 *     resolve: {
 *       alias: { "@radial/sdk": "/path/to/radial/app/src/index.ts" },  // if linking locally
 *     },
 *   });
 *
 * Next.js: add to `next.config.js`:
 *
 *   webpack: (config) => {
 *     config.resolve.fallback = { fs: false, os: false, path: false };
 *     return config;
 *   }
 *
 * These fallbacks ensure that if someone accidentally imports `@radial/sdk/node`
 * (Node-only), webpack returns an empty stub instead of blowing up at bundle time.
 * ──────────────────────────────────────────────────────────────────────────── */
