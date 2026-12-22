import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductRail } from "@/components/product-rail";

export default function NotFound() {
  return (
    <>
      <div className="px-site grid justify-items-center gap-5 py-[clamp(72px,11vw,140px)] text-center">
        <span className="cap text-taupe">Error 404</span>
        <h1 className="display text-[clamp(40px,5vw,72px)]">This page has <span className="display-italic">evaporated.</span></h1>
        <p className="max-w-[30em] text-muted-foreground">It may have moved, or never existed. The collection is still here.</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild size="lg"><Link href="/shop/">Shop perfumes</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/">Home</Link></Button>
        </div>
      </div>
      <div className="border-t border-border"><ProductRail title="Popular" eyebrow="Shop" /></div>
    </>
  );
}
