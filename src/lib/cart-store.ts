// Tiny cart store kept in localStorage. Read it with useSyncExternalStore.
import { getProduct, type SizeKey } from "./products";

export type CartLine = { slug: string; size: SizeKey; qty: number };

const KEY = "mke_cart_v2";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(raw)) lines = raw.filter((l: CartLine) => getProduct(l.slug) && l.qty > 0);
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        loaded = false;
        load();
        cb();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  },
  get() {
    load();
    return lines;
  },
  server() {
    return EMPTY;
  },
  add(line: CartLine) {
    const i = lines.findIndex((l) => l.slug === line.slug && l.size === line.size);
    if (i >= 0) commit(lines.map((l, j) => (j === i ? { ...l, qty: l.qty + line.qty } : l)));
    else commit([...lines, line]);
  },
  setQty(index: number, qty: number) {
    if (qty < 1) commit(lines.filter((_, j) => j !== index));
    else commit(lines.map((l, j) => (j === index ? { ...l, qty } : l)));
  },
  remove(index: number) {
    commit(lines.filter((_, j) => j !== index));
  },
};

export const linePrice = (l: CartLine) => (getProduct(l.slug)?.prices[l.size] ?? 0) * l.qty;
export const subtotal = (ls: CartLine[]) => ls.reduce((a, l) => a + linePrice(l), 0);
export const itemCount = (ls: CartLine[]) => ls.reduce((a, l) => a + l.qty, 0);
