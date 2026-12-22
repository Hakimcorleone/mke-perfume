"use client";

import * as React from "react";
import { cartStore, type CartLine } from "@/lib/cart-store";

type Ctx = { lines: CartLine[]; open: boolean; setOpen: (o: boolean) => void };
const CartCtx = React.createContext<Ctx>({ lines: [], open: false, setOpen: () => {} });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = React.useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.server);
  const [open, setOpen] = React.useState(false);
  return <CartCtx.Provider value={{ lines, open, setOpen }}>{children}</CartCtx.Provider>;
}

export const useCart = () => React.useContext(CartCtx);
