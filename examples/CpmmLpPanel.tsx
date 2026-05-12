/**
 * CPMM (curve_type=2, Raydium-style) LP component — shows the full workflow:
 * - Init pool (initialize_cpmm_bin) — atomic: bin + CpmmExtension + LP mint + sqrt LP shares
 * - Add liquidity with ceiling rounding (depositor pays slightly more than exact)
 * - Remove liquidity with floor rounding (user gets slightly less than exact)
 *
 * Copy as a template into your frontend repo. Requires:
 *   - @solana/wallet-adapter-react configured
 *   - @radial/sdk
 *   - optionally <RadialProvider programId={...}> wrapping this component
 */

import { useConnection } from "@solana/wallet-adapter-react";
import { PublicKey, Transaction } from "@solana/web3.js";
import { useCallback, useState } from "react";
import BN from "bn.js";
import {
  useRadialClient,
  useBin,
  useCpmmExtension,
  user,
  findBinPda,
  type RadialClient,
} from "@radial/sdk";

interface CpmmLpPanelProps {
  hubPda: PublicKey;
  hubMint: PublicKey;
  tokenXMint: PublicKey;
}

export function CpmmLpPanel({ hubPda, hubMint, tokenXMint }: CpmmLpPanelProps) {
  const { client, publicKey } = useRadialClient();
  const { connection } = useConnection();

  // CPMM bin index is always 0 (one-pool-per-pair, Raydium semantics)
  const { data: bin, refresh: refreshBin } = useBin(hubPda, tokenXMint, 0, {
    refetchInterval: 10_000,
  });

  // Derive bin PDA for CpmmExtension lookup
  const [binPda] = client
    ? findBinPda(hubPda, tokenXMint, 0, client.programId)
    : [null, 0];
  const { data: cpmmExt, refresh: refreshExt } = useCpmmExtension(binPda, {
    refetchInterval: 10_000,
  });

  if (!client || !publicKey) return <button>Connect wallet</button>;

  const poolExists = bin !== null;
  const isCpmm = bin?.curveType === 2;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}>
      <h3>CPMM Pool — {tokenXMint.toBase58().slice(0, 6)}…</h3>

      {!poolExists && (
        <InitPool
          client={client}
          hubPda={hubPda}
          hubMint={hubMint}
          tokenXMint={tokenXMint}
          onSuccess={() => {
            refreshBin();
            refreshExt();
          }}
        />
      )}

      {poolExists && !isCpmm && (
        <div style={{ color: "orange" }}>
          Bin exists but curve_type = {bin!.curveType} (NOT CPMM). Use the DLMM panel.
        </div>
      )}

      {poolExists && isCpmm && cpmmExt && (
        <>
          <PoolStats bin={bin!} lpSupply={cpmmExt.lpSupply} />
          <AddRemoveLp
            client={client}
            hubPda={hubPda}
            hubMint={hubMint}
            tokenXMint={tokenXMint}
            lpSupply={cpmmExt.lpSupply}
            onSuccess={() => {
              refreshBin();
              refreshExt();
            }}
          />
        </>
      )}
    </div>
  );
}

// ── Sub-component: init pool (creator deposits initial reserves) ─────────

function InitPool({
  client,
  hubPda,
  hubMint,
  tokenXMint,
  onSuccess,
}: {
  client: RadialClient;
  hubPda: PublicKey;
  hubMint: PublicKey;
  tokenXMint: PublicKey;
  onSuccess: () => void;
}) {
  const { connection } = useConnection();
  const [amountX, setAmountX] = useState("");
  const [amountHub, setAmountHub] = useState("");
  const [feeBps, setFeeBps] = useState(30);
  const [loading, setLoading] = useState(false);

  const handleInit = useCallback(async () => {
    if (!amountX || !amountHub) return;
    setLoading(true);
    try {
      const ix = await user.initializeCpmmBinIx(client, hubPda, hubMint, tokenXMint, {
        amountXInit: new BN(amountX),
        amountHubInit: new BN(amountHub),
        feeBps,
        baseStepBps: 10,
      });
      await client.provider.sendAndConfirm(new Transaction().add(ix));
      onSuccess();
    } catch (e) {
      console.error("Init CPMM failed:", e);
      alert(`Init failed: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setLoading(false);
    }
  }, [client, hubPda, hubMint, tokenXMint, amountX, amountHub, feeBps, onSuccess, connection]);

  return (
    <div style={{ border: "1px dashed #aaa", padding: 12 }}>
      <strong>Initialize CPMM pool (one-time)</strong>
      <p style={{ fontSize: 12, color: "#666" }}>
        Creator deposits initial reserves; minted LP = sqrt(x·y) − 100 (MIN_LIQUIDITY phantom).
      </p>
      <label>Amount token_x: <input value={amountX} onChange={(e) => setAmountX(e.target.value)} /></label>
      <label>Amount hub_token: <input value={amountHub} onChange={(e) => setAmountHub(e.target.value)} /></label>
      <label>Fee bps: <input type="number" value={feeBps} onChange={(e) => setFeeBps(Number(e.target.value))} /></label>
      <button onClick={handleInit} disabled={loading || !amountX || !amountHub}>
        {loading ? "Initializing…" : "Initialize pool"}
      </button>
    </div>
  );
}

function PoolStats({ bin, lpSupply }: { bin: any; lpSupply: BN }) {
  const k = new BN(bin.hubTokenBalance.toString()); // requires reading token_x from bin_token_x_ata separately (ATA, not state)
  return (
    <div style={{ fontSize: 13 }}>
      <div>Hub balance (ledger): {bin.hubTokenBalance.toString()}</div>
      <div>LP supply (circulating): {lpSupply.toString()}</div>
      <div>Fee: {bin.feeBps} bps · Status: {bin.status === 0 ? "active" : "paused"}</div>
    </div>
  );
}

// ── Sub-component: add / remove LP ───────────────────────────────────────

function AddRemoveLp({
  client,
  hubPda,
  hubMint,
  tokenXMint,
  lpSupply,
  onSuccess,
}: {
  client: RadialClient;
  hubPda: PublicKey;
  hubMint: PublicKey;
  tokenXMint: PublicKey;
  lpSupply: BN;
  onSuccess: () => void;
}) {
  const { connection } = useConnection();
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [lpAmount, setLpAmount] = useState("");
  const [maxIn, setMaxIn] = useState("");   // for add (slippage cap)
  const [minOut, setMinOut] = useState(""); // for remove (slippage floor)
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!lpAmount) return;
    setLoading(true);
    try {
      const ix =
        mode === "add"
          ? await user.addLiquidityCpmmIx(client, hubPda, hubMint, tokenXMint, {
              lpTokenAmount: new BN(lpAmount),
              maxTokenXIn: new BN(maxIn || "0"),
              maxHubTokenIn: new BN(maxIn || "0"),
            })
          : await user.removeLiquidityCpmmIx(client, hubPda, hubMint, tokenXMint, {
              lpTokenAmount: new BN(lpAmount),
              minTokenXOut: new BN(minOut || "0"),
              minHubTokenOut: new BN(minOut || "0"),
            });
      await client.provider.sendAndConfirm(new Transaction().add(ix));
      setLpAmount("");
      onSuccess();
    } catch (e) {
      console.error(`${mode} liquidity failed:`, e);
      alert(`${mode} failed: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setLoading(false);
    }
  }, [client, hubPda, hubMint, tokenXMint, mode, lpAmount, maxIn, minOut, onSuccess, connection]);

  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <div>
        <button onClick={() => setMode("add")} style={{ fontWeight: mode === "add" ? "bold" : "normal" }}>
          Add LP
        </button>
        <button onClick={() => setMode("remove")} style={{ fontWeight: mode === "remove" ? "bold" : "normal" }}>
          Remove LP
        </button>
      </div>

      <label>
        LP tokens to {mode === "add" ? "mint" : "burn"}:
        <input value={lpAmount} onChange={(e) => setLpAmount(e.target.value)} />
      </label>

      {mode === "add" ? (
        <label>
          Max input each (slippage cap, ceiling rounding):
          <input value={maxIn} onChange={(e) => setMaxIn(e.target.value)} />
        </label>
      ) : (
        <label>
          Min output each (slippage floor, floor rounding):
          <input value={minOut} onChange={(e) => setMinOut(e.target.value)} />
        </label>
      )}

      <button onClick={handleSubmit} disabled={loading || !lpAmount}>
        {loading ? "Working…" : mode === "add" ? "Add liquidity" : "Remove liquidity"}
      </button>

      <small style={{ display: "block", marginTop: 8, color: "#666" }}>
        Note: Raydium-faithful rounding — add requires max_in ≥ ceil(lp · reserve / supply);
        remove returns floor(lp · reserve / supply). MIN_LIQUIDITY=100 LP is permanent (never minted).
      </small>
    </div>
  );
}
