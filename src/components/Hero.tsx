import Image from "next/image";
import type { Copy } from "@/data/copy";
import { pathFor, shop, type Locale } from "@/data/shop";
import { SpeedStreaks } from "./SpeedStreaks";

export function Hero({ locale, t }: { locale: Locale; t: Copy }) {
  return (
    <section className="grain relative isolate min-h-[88svh] overflow-x-clip overflow-y-hidden bg-pine-deep text-mist">
      <div className="hero-media absolute inset-0 overflow-hidden">
        <Image
          src={shop.heroImage}
          alt={t.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="hero-surge object-cover object-[center_40%]"
        />
        <SpeedStreaks />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-pine-deep via-pine-deep/55 to-pine-deep/20" />
      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
        <p className="reveal is-in text-xs uppercase tracking-[0.28em] text-amber-soft">
          {t.hero.eyebrow}
        </p>
        <h1 className="reveal is-in font-display mt-4 max-w-3xl text-4xl text-mist sm:text-6xl md:text-[4.4rem]">
          {t.hero.title}
        </h1>
        <p className="reveal is-in mt-5 max-w-xl text-base text-mist/90 sm:text-lg">
          {t.hero.lead}
        </p>
        <div className="reveal is-in mt-8 flex flex-wrap items-center gap-3">
          <a
            href={shop.phone.tel}
            className="amber-btn inline-flex rounded-full px-5 py-3 text-sm font-semibold"
          >
            {t.hero.ctaCall}
          </a>
          <a
            href={pathFor(locale, "fleet")}
            className="ghost-btn inline-flex rounded-full border border-mist/40 px-5 py-3 text-sm font-medium text-mist hover:border-amber-soft hover:text-amber-soft"
          >
            {t.hero.ctaFleet}
          </a>
        </div>
        <p className="reveal is-in mt-6 text-sm text-mist/75">{t.hero.hours}</p>
        <p className="mt-3 text-[0.7rem] text-mist/55">{t.hero.imageNote}</p>
      </div>
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-16 w-full text-mist"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="road-line is-in"
          pathLength="1"
          d="M0 70 C 180 20, 320 60, 500 40 S 860 10, 1200 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.45"
        />
      </svg>
    </section>
  );
}
