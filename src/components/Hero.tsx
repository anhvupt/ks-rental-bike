import Image from "next/image";
import type { Copy } from "@/data/copy";
import { pathFor, shop, type Locale } from "@/data/shop";
import { SpeedStreaks } from "./SpeedStreaks";

export function Hero({ locale, t }: { locale: Locale; t: Copy }) {
  return (
    <section className="grain relative isolate min-h-[88svh] overflow-x-clip overflow-y-hidden bg-asphalt text-paper">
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/75 to-asphalt/35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgb(13_15_18_/_0.62)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
        <p className="reveal is-in text-xs font-medium uppercase tracking-[0.22em] text-signal">
          {t.hero.eyebrow}
        </p>
        <h1 className="reveal is-in font-display mt-4 max-w-3xl text-[1.85rem] text-paper sm:text-5xl md:text-[3.35rem]">
          {t.hero.title}
        </h1>
        <p className="reveal is-in mt-5 max-w-xl text-base leading-relaxed text-paper/90 sm:text-lg">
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
            className="ghost-btn inline-flex rounded-full border border-paper/25 px-5 py-3 text-sm font-medium text-paper hover:border-signal hover:text-signal"
          >
            {t.hero.ctaFleet}
          </a>
        </div>
        <p className="reveal is-in mt-6 text-sm text-steel">{t.hero.hours}</p>
        <p className="mt-3 text-[0.7rem] leading-relaxed text-steel">{t.hero.imageNote}</p>
      </div>
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-16 w-full text-signal"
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
          opacity="0.55"
        />
      </svg>
    </section>
  );
}
