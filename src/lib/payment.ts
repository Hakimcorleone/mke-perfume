// PAYMENT GATEWAY PLACEHOLDER. Not wired yet.
// To go live (Billplz, ToyyibPay or Stripe): add a Worker route that creates the bill with the
// secret key (wrangler secret), a callback that marks the order paid, and a return page.
// Recalculate prices on the server. Then set SITE.paymentLive = true.
import type { CartLine } from "./cart-store";

export type Customer = { name: string; phone: string; email: string; address: string; postcode: string; state: string };
export type PaymentMethod = "fpx" | "duitnow" | "ewallet" | "card";
export type OrderDraft = { lines: CartLine[]; customer: Customer; method: PaymentMethod; subtotal: number; shipping: number; total: number; gift: boolean; note: string };
export type PaymentResult = { ok: true; redirectUrl: string } | { ok: false; message: string };

export async function startPayment(order: OrderDraft): Promise<PaymentResult> {
  void order;
  return { ok: false, message: "Payment is not connected yet." };
}
