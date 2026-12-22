import type { Metadata } from "next";
import { PageTitle } from "@/components/page";
import { CartPage } from "@/components/cart";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageTitle title="Your bag" />
      <CartPage />
    </>
  );
}
