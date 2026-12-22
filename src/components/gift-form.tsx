"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { SITE, waLink } from "@/lib/site";

const TYPES = ["Wedding door gift", "Corporate gift", "Raya hamper", "Event", "Other"];

/** Gift enquiry. Opens WhatsApp with the details filled in (no server needed). */
export function GiftForm() {
  const [done, setDone] = React.useState<string | null>(null);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "");
    const msg = ["Hi MKE, I would like a gift quote.", `Name: ${name}`, `Phone: ${f.get("phone")}`, `Type: ${f.get("type")}`, `Quantity: ${f.get("qty") || "-"}`, `Date needed: ${f.get("date") || "-"}`, `Notes: ${f.get("note") || "-"}`].join("\n");
    if (SITE.whatsappReady) {
      window.open(waLink(msg), "_blank", "noopener");
      setDone(`Thank you, ${name}. WhatsApp is open with your details. Tap send.`);
    } else setDone(`Thank you, ${name}. (Not connected yet: MKE's WhatsApp number is not added, so nothing was sent.)`);
    e.currentTarget.reset();
  }
  return (
    <form onSubmit={submit} className="grid gap-3.5">
      <div className="grid gap-3 sm:grid-cols-2">
        <Label>Name<Input name="name" required autoComplete="name" /></Label>
        <Label>Phone<Input name="phone" type="tel" required autoComplete="tel" /></Label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Label>Type<NativeSelect name="type">{TYPES.map((t) => <option key={t}>{t}</option>)}</NativeSelect></Label>
        <Label>Quantity<Input name="qty" type="number" min={1} inputMode="numeric" placeholder="e.g. 200" /></Label>
        <Label>Date needed<Input name="date" type="date" /></Label>
      </div>
      <Label>Notes<Textarea name="note" placeholder="Budget per gift, packaging, card wording" /></Label>
      <Button type="submit" size="lg">Send on WhatsApp</Button>
      {done && <div className="bg-secondary px-4 py-3 text-[13.5px]" role="status">{done}</div>}
      <span className="text-[12.5px] text-muted-foreground">We reply with options and a quote.</span>
    </form>
  );
}
