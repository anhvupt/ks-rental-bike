import type { Copy } from "@/data/copy";
import { pathFor, shop, type Locale } from "@/data/shop";
import { Logo } from "./Logo";

export function Footer({ locale, t }: { locale: Locale; t: Copy }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-stone bg-mist pb-28 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-ink-soft">{t.footer.tagline}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {locale === "vi" ? shop.address.full : shop.address.fullEn}
          </p>
        </div>
        <div className="text-sm text-ink-soft">
          <p>
            <a href={shop.phone.tel} className="text-pine underline decoration-amber/70">
              {locale === "vi" ? shop.phone.displayVi : shop.phone.display}
            </a>
          </p>
          <p className="mt-2">{t.location.hours}</p>
          <p className="mt-2">
            <a href={shop.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-pine">
              {t.location.facebook}
            </a>
            {" · "}
            <a href={pathFor(locale === "vi" ? "en" : "vi")} className="hover:text-pine">
              {t.nav.switchLabel}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-stone px-4 py-6 text-xs text-ink-soft sm:px-6">
        <p>
          © {year} {shop.name}. {t.footer.demo}
        </p>
        <p className="mt-1">{t.footer.imageNote}</p>
      </div>
    </footer>
  );
}
