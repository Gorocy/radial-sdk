// Context provider for default programId + commitment. Eliminates prop drilling
// — all useRadialClient/useRadialQueries hooks automatically read overrides
// from the nearest RadialProvider in the component tree.
//
// Frontend typically wraps the root component:
// ```tsx
// <ConnectionProvider endpoint={rpcUrl}>
//   <WalletProvider wallets={wallets}>
//     <WalletModalProvider>
//       <RadialProvider programId={MY_PROGRAM_ID}>
//         <App />
//       </RadialProvider>
//     </WalletModalProvider>
//   </WalletProvider>
// </ConnectionProvider>
// ```
//
// This file is not type-checked in this repo (react is a peer dep). Frontend devs
// get full types in their project automatically.

import { createContext, useContext, type ReactNode } from "react";
import type { PublicKey, Commitment } from "@solana/web3.js";

export interface RadialContextValue {
  programId?: PublicKey | string;
  commitment?: Commitment;
}

const RadialContext = createContext<RadialContextValue>({});

export interface RadialProviderProps extends RadialContextValue {
  children: ReactNode;
}

export function RadialProvider({ programId, commitment, children }: RadialProviderProps) {
  return (
    <RadialContext.Provider value={{ programId, commitment }}>
      {children}
    </RadialContext.Provider>
  );
}

/// Internal — used by useRadialClient to pull defaults from the nearest
/// RadialProvider. If no provider exists, returns an empty object and the hook
/// uses its own defaults (PROGRAM_ID env / hardcoded + "confirmed").
export function useRadialContext(): RadialContextValue {
  return useContext(RadialContext);
}
