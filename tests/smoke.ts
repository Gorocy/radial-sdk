import { expect } from "chai";
import { PublicKey, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import {
  createMint,
  createAssociatedTokenAccount,
  getAssociatedTokenAddressSync,
  mintTo,
} from "@solana/spl-token";
import BN from "bn.js";
import { RadialClient } from "../src/client";
import { findHubPda, findBinPda, findPositionPda } from "../src/pdas";
import { initializeIx, initializeDlmmBinIx, CURVE_CONSTANT_PRICE } from "../src/admin";
import { addLiquidityIx, removeLiquidityIx, swapInBinIx } from "../src/user";
import { getHub, getBin, getPosition } from "../src/readers";
import { getConnection } from "../src/connection";
import { loadWallet } from "../src/node-wallet";

describe("RadialDex SDK smoke (localnet)", function () {
  this.timeout(60_000);

  const conn = getConnection();
  const wallet = loadWallet();
  const client = RadialClient.load();

  let hubMint: PublicKey;
  let tokenXMint: PublicKey;
  let hubPda: PublicKey;
  let binPda: PublicKey;
  let positionPda: PublicKey;
  let userTokenXAta: PublicKey;
  let userHubAta: PublicKey;
  let hubVaultAta: PublicKey;

  const BIN_INDEX = 0;
  // Price 1.0 (9-decimal precision): 1 hub_token = 1 token_x
  const INITIAL_PRICE = new BN("1000000000");
  const FEE_BPS = 30;

  before(async () => {
    // Two mints: hubMint (e.g. wSOL stand-in) + tokenXMint
    hubMint = await createMint(conn, wallet, wallet.publicKey, null, 9);
    tokenXMint = await createMint(conn, wallet, wallet.publicKey, null, 6);

    [hubPda] = findHubPda(hubMint, client.programId);
    [binPda] = findBinPda(hubPda, tokenXMint, BIN_INDEX, client.programId);
    [positionPda] = findPositionPda(wallet.publicKey, binPda, client.programId);

    // User ATAs (will be funded after init)
    userTokenXAta = await createAssociatedTokenAccount(conn, wallet, tokenXMint, wallet.publicKey);
    userHubAta = await createAssociatedTokenAccount(conn, wallet, hubMint, wallet.publicKey);
    await mintTo(conn, wallet, tokenXMint, userTokenXAta, wallet.publicKey, 1_000_000);
    await mintTo(conn, wallet, hubMint, userHubAta, wallet.publicKey, 1_000_000_000_000);  // 1000 SOL-units
  });

  it("initializes hub + hub vault ATA", async () => {
    const ix = await initializeIx(client, { mint: hubMint, binStepBps: 10, tMax: 32 });
    await sendAndConfirmTransaction(conn, new Transaction().add(ix), [wallet]);

    const hub = await getHub(client, hubMint);
    expect(hub.tMax).to.equal(32);
    expect(hub.binStepBps).to.equal(10);
    expect(hub.authority.toBase58()).to.equal(wallet.publicKey.toBase58());

    // Klient tworzy hub_vault_token_ata (canonical ATA: owner=hub PDA)
    hubVaultAta = getAssociatedTokenAddressSync(hubMint, hubPda, true);
    await createAssociatedTokenAccount(conn, wallet, hubMint, hubPda, undefined, undefined, undefined, true);
  });

  it("initializes DLMM bin (curve_type=0 ConstantPrice)", async () => {
    const ix = await initializeDlmmBinIx(
      client,
      hubPda,
      hubMint,
      tokenXMint,
      BIN_INDEX,
      CURVE_CONSTANT_PRICE,
      FEE_BPS,
      10,           // base_step_bps
      INITIAL_PRICE,
    );
    await sendAndConfirmTransaction(conn, new Transaction().add(ix), [wallet]);

    const bin = await getBin(client, hubPda, tokenXMint, BIN_INDEX);
    expect(bin.curveType).to.equal(0);
    expect(bin.feeBps).to.equal(FEE_BPS);
    expect(bin.price.toString()).to.equal(INITIAL_PRICE.toString());
    expect(bin.hubTokenBalance.toString()).to.equal("0");
  });

  it("add liquidity 10_000 token_x + 10_000 hub_token", async () => {
    const ix = await addLiquidityIx(
      client,
      hubPda,
      hubMint,
      tokenXMint,
      BIN_INDEX,
      {
        amountX: 10_000,
        amountHub: 10_000,
        minLiquidityShare: new BN(0),
      },
    );
    await sendAndConfirmTransaction(conn, new Transaction().add(ix), [wallet]);

    const bin = await getBin(client, hubPda, tokenXMint, BIN_INDEX);
    expect(bin.hubTokenBalance.toNumber()).to.equal(10_000);

    const position = await getPosition(client, wallet.publicKey, binPda);
    expect(position).to.not.be.null;
    expect(position!.liquidityShare.toString()).to.not.equal("0");
  });

  it("swap 1_000 token_x → hub_token in bin", async () => {
    const slot = await conn.getSlot();
    const ix = await swapInBinIx(
      client,
      hubPda,
      hubMint,
      tokenXMint,
      BIN_INDEX,
      {
        amountIn: 1_000,
        side: 0,                       // token_x → hub_token
        minAmountOut: 900,             // slippage tolerance
        deadlineSlot: slot + 100,      // deadline 100 slots ahead
      },
    );
    await sendAndConfirmTransaction(conn, new Transaction().add(ix), [wallet]);

    const bin = await getBin(client, hubPda, tokenXMint, BIN_INDEX);
    // hub_token_balance decreased (user took hub_token out)
    expect(bin.hubTokenBalance.toNumber()).to.be.lessThan(10_000);
  });

  it("remove liquidity (burn portion of position)", async () => {
    const positionPre = await getPosition(client, wallet.publicKey, binPda);
    expect(positionPre).to.not.be.null;
    const burnAmount = new BN(positionPre!.liquidityShare).divn(4); // burn 25%

    const ix = await removeLiquidityIx(
      client,
      hubPda,
      hubMint,
      tokenXMint,
      BIN_INDEX,
      {
        liquidityBurn: burnAmount,
        minTokenXOut: 0,
        minHubTokenOut: 0,
      },
    );
    await sendAndConfirmTransaction(conn, new Transaction().add(ix), [wallet]);

    const positionPost = await getPosition(client, wallet.publicKey, binPda);
    expect(positionPost).to.not.be.null;
    expect(positionPost!.liquidityShare.toString()).to.not.equal(positionPre!.liquidityShare.toString());
  });
});
