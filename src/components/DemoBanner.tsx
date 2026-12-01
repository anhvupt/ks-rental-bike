import type { Copy } from "@/data/copy";
import { shop } from "@/data/shop";

export function DemoBanner({ t }: { t: Copy }) {
  if (!shop.demo.enabled) return null;
  return (
    <div
      role="note"
      className="relative z-50 bg-pine-deep px-4 py-2 text-center text-[0.8rem] leading-snug text-mist"
    >
      {t.demoBanner}
    </div>
  );
}
