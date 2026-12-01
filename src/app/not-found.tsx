import { headers } from "next/headers";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCopy } from "@/data/copy";
import { pathFor, shop, type Locale } from "@/data/shop";

export default async function NotFound() {
  const headerList = await headers();
  const locale = (headerList.get("x-locale") === "en" ? "en" : "vi") as Locale;
  const t = getCopy(locale);

  return (
    <>
      <DemoBanner t={t} />
      <Header locale={locale} t={t} />
      <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center px-4 py-20 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-amber">404</p>
        <h1 className="font-display mt-4 text-4xl text-paper sm:text-6xl">
          {t.notFound.title}
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-steel">{t.notFound.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={pathFor(locale)}
            className="amber-btn inline-flex rounded-full px-5 py-3 text-sm font-semibold"
          >
            {t.notFound.cta}
          </a>
          <a
            href={shop.phone.tel}
            className="inline-flex rounded-full border border-line px-5 py-3 text-sm font-medium text-paper"
          >
            {t.nav.call}
          </a>
        </div>
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}
