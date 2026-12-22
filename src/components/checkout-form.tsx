"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { subtotal } from "@/lib/cart-store";
import { SIZES, getProduct } from "@/lib/products";
import { SITE, STATES, shippingFor, waLink } from "@/lib/site";
import { startPayment, type PaymentMethod } from "@/lib/payment";
import { RM } from "@/lib/utils";
import { useCart } from "./cart-provider";
import { CartLines, Row } from "./cart";

const METHODS: { v: PaymentMethod; t: string; d: string }[] = [
  { v: "fpx", t: "FPX online banking", d: "Maybank2u, CIMB Clicks, Bank Islam and more" },
  { v: "duitnow", t: "DuitNow QR", d: "Scan with any banking or e-wallet app" },
  { v: "ewallet", t: "e-Wallet", d: "Touch 'n Go, GrabPay, Boost" },
  { v: "card", t: "Debit / credit card", d: "Visa, Mastercard" },
];

export function CheckoutForm() {
  const { lines } = useCart();
  const [state, setState] = React.useState<string>("Selangor");
  const [method, setMethod] = React.useState<PaymentMethod>("fpx");
  const [gift, setGift] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [waMsg, setWaMsg] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const sub = subtotal(lines);
  const ship = shippingFor(sub, state);
  const total = sub + ship;

  if (!lines.length)
    return (
      <div className="px-site grid justify-items-center gap-5 py-20 text-center">
        <p className="text-muted-foreground">Your bag is empty.</p>
        <Button asChild><Link href="/shop/">Shop the collection</Link></Button>
      </div>
    );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const customer = { name: String(f.get("name")), phone: String(f.get("phone")), email: String(f.get("email")), address: String(f.get("address")), postcode: String(f.get("postcode")), state };
    const note = String(f.get("note") || "");
    setBusy(true);
    const res = await startPayment({ lines, customer, method, subtotal: sub, shipping: ship, total, gift, note });
    setBusy(false);
    if (res.ok) return window.location.assign(res.redirectUrl);
    setNotice(res.message);
    const items = lines.map((l) => `- ${getProduct(l.slug)!.name}, ${SIZES.find((s) => s.key === l.size)?.label} x${l.qty}`).join("\n");
    setWaMsg(`Hi MKE, I would like to order:\n${items}\nTotal: ${RM(total)} (incl. delivery)\nName: ${customer.name}\nPhone: ${customer.phone}\nAddress: ${customer.address}, ${customer.postcode} ${customer.state}${gift ? `\nGift note: ${note}` : ""}`);
  }

  return (
    <form onSubmit={submit} className="px-site grid gap-12 py-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-3.5">
        <h2 className="display text-[28px]">Delivery</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Label>Full name<Input name="name" required autoComplete="name" /></Label>
          <Label>Phone<Input name="phone" type="tel" required autoComplete="tel" /></Label>
        </div>
        <Label>Email (for your receipt)<Input name="email" type="email" required autoComplete="email" /></Label>
        <Label>Address<Textarea name="address" required autoComplete="street-address" /></Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <Label>Postcode<Input name="postcode" required inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" /></Label>
          <Label>
            State
            <NativeSelect value={state} onChange={(e) => setState(e.target.value)} name="state">
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </NativeSelect>
          </Label>
        </div>
        <label className="mt-2 flex items-center gap-2.5 text-[13.5px]">
          <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-[var(--ink)]" />
          This is a gift. Add a handwritten card.
        </label>
        {gift && <Label>Card message<Textarea name="note" maxLength={200} placeholder="Up to 200 characters" /></Label>}

        <h2 className="display mt-6 text-[28px]">Payment</h2>
        <RadioGroup value={method} onValueChange={(v) => setMethod(v as PaymentMethod)} aria-label="Payment method">
          {METHODS.map((m) => (
            <label key={m.v} className="flex cursor-pointer items-center gap-3 border border-border px-4 py-3.5 text-[13.5px] has-[[data-state=checked]]:border-foreground">
              <RadioGroupItem value={m.v} />
              <span>
                {m.t}
                <small className="block text-xs text-muted-foreground">{m.d}</small>
              </span>
            </label>
          ))}
        </RadioGroup>
        {!SITE.paymentLive && (
          <p className="border-l-2 border-foreground bg-secondary px-4 py-3 text-[12.5px]">
            <b className="font-medium">Payment is not connected yet.</b> Once live, the pay button opens a secure payment page (for example Billplz or ToyyibPay). No money is taken in this prototype.
          </p>
        )}
      </div>

      <aside className="grid h-max gap-3 bg-card p-6 md:sticky md:top-24">
        <h2 className="display text-[28px]">Your order</h2>
        <CartLines compact />
        <Row k="Subtotal" v={RM(sub)} />
        <Row k={`Delivery to ${state}`} v={ship ? RM(ship) : "Free"} />
        <Row k="Total" v={RM(total)} big />
        <Button type="submit" size="lg" disabled={busy}>{busy ? "One moment..." : `Pay ${RM(total)}`}</Button>
        {notice && (
          <div role="status" className="grid gap-2 bg-background p-3.5 text-[13px]">
            <b className="font-medium">{notice}</b>
            {SITE.whatsappReady && waMsg ? (
              <Button asChild variant="outline"><a href={waLink(waMsg)} target="_blank" rel="noopener">Send this order on WhatsApp</a></Button>
            ) : (
              <span className="text-muted-foreground">Nothing was charged. Your bag is saved.</span>
            )}
          </div>
        )}
      </aside>
    </form>
  );
}
