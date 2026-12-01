import type { Copy } from "@/data/copy";
import { shop, type Locale } from "@/data/shop";
import { Reveal } from "./Reveal";

export function Location({ locale, t }: { locale: Locale; t: Copy }) {
  const address = locale === "vi" ? shop.address.full : shop.address.fullEn;
  const phone = locale === "vi" ? shop.phone.displayVi : shop.phone.display;

  return (
    <section id="location" className="scroll-mt-24 bg-mist-deep/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-amber">
            {t.location.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl text-pine sm:text-5xl">
            {t.location.title}
          </h2>
          <p className="mt-4 text-ink-soft">{t.location.lead}</p>
          <address className="mt-8 not-italic">
            <p className="font-display text-xl text-pine">{shop.name}</p>
            <p className="mt-2 text-ink-soft">{address}</p>
          </address>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-ink-soft">
                {t.location.hoursLabel}
              </dt>
              <dd className="mt-1 font-medium text-pine">{t.location.hours}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-ink-soft">
                {t.location.phoneLabel}
              </dt>
              <dd className="mt-1">
                <a href={shop.phone.tel} className="font-medium text-pine underline decoration-amber/70">
                  {phone}
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={shop.phone.tel}
              className="amber-btn inline-flex rounded-full px-5 py-3 text-sm font-semibold"
            >
              {t.nav.call}
            </a>
            <a
              href={shop.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-pine px-5 py-3 text-sm font-medium text-pine hover:bg-pine hover:text-mist"
            >
              {t.location.directions}
            </a>
            <a
              href={shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-stone px-5 py-3 text-sm font-medium text-ink-soft hover:border-pine hover:text-pine"
            >
              {t.location.facebook}
            </a>
          </div>
        </Reveal>
        <Reveal delay={2} className="overflow-hidden rounded-3xl border border-stone bg-stone shadow-lift">
          <iframe
            title={t.location.mapTitle}
            src={shop.mapsEmbedUrl}
            className="h-[22rem] w-full border-0 lg:h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
