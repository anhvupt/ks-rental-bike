import type { Copy } from "@/data/copy";
import { shop } from "@/data/shop";

export function DemoBanner({ t }: { t: Copy }) {
  if (!shop.demo.enabled) return null;
  return (
    <div
      role="note"
      className="relative z-50 border-b border-line bg-asphalt-card px-4 py-2.5 text-center text-[0.8rem] leading-relaxed text-paper shadow-[inset_0_2px_0_0_#F97316]"
    >
      {t.demoBanner}
    </div>
  );
}
