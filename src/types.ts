import * as anchor from "@coral-xyz/anchor";
import type { RadialDex } from "./idl/radial_dex";

export type { RadialDex };

type Accounts = anchor.IdlAccounts<RadialDex>;

// Core hub/bin/positon/keeper
export type HubAccount = Accounts["hubAccount"];
export type BinAccount = Accounts["binAccount"];
export type Position = Accounts["position"];
export type Keeper = Accounts["keeper"];
export type VolumeTracker = Accounts["volumeTracker"];

// CPMM curve_type=2
export type CpmmExtension = Accounts["cpmmExtension"];

// Yield vaults
export type KaminoYieldVault = Accounts["kaminoYieldVault"];
export type MarginfiYieldVault = Accounts["marginfiYieldVault"];
export type MarinadeYieldVault = Accounts["marinadeYieldVault"];
export type NativeStakeYieldVault = Accounts["nativeStakeYieldVault"];
export type NativeStakeBucket = Accounts["nativeStakeBucket"];
