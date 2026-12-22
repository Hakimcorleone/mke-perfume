import type { Metadata } from "next";
import { PageTitle } from "@/components/page";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageTitle title="Checkout" />
      <CheckoutForm />
    </>
  );
}
