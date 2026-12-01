import type { Copy } from "@/data/copy";
import { shop } from "@/data/shop";

export function StickyBar({ t }: { t: Copy }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-asphalt-mid/95 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <a
          href={shop.phone.tel}
          className="amber-btn flex-1 rounded-full py-3 text-center text-sm font-semibold"
        >
          {t.sticky.call}
        </a>
        {shop.demo.enabled ? (
          <>
            <a
              href={shop.demo.zaloUrl}
              className="flex-1 rounded-full border border-line py-3 text-center text-sm font-medium text-paper"
              rel="noreferrer"
              target="_blank"
            >
              {t.sticky.zaloDemo}
            </a>
            <a
              href={shop.demo.whatsappUrl}
              className="flex-1 rounded-full border border-line py-3 text-center text-sm font-medium text-steel"
              rel="noreferrer"
              target="_blank"
            >
              {t.sticky.whatsappDemo}
            </a>
          </>
        ) : null}
      </div>
    </div>
  );
}
