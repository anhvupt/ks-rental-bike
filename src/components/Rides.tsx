import Image from "next/image";
import type { Copy } from "@/data/copy";
import { shop, type Locale } from "@/data/shop";
import { Reveal } from "./Reveal";

export function Rides({ locale, t }: { locale: Locale; t: Copy }) {
  return (
    <section id="rides" className="mx-auto max-w-6xl scroll-mt-24 overflow-x-clip px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-amber">{t.rides.eyebrow}</p>
        <h2 className="font-display mt-3 max-w-2xl text-[1.75rem] text-paper sm:text-4xl lg:text-5xl">
          {t.rides.title}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-steel">{t.rides.lead}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {t.rides.items.map((ride, i) => {
          const media = shop.rides.find((r) => r.id === ride.id);
          return (
            <Reveal
              key={ride.id}
              as="article"
              delay={(i + 1) as 1 | 2 | 3}
              className="card-lift overflow-hidden rounded-3xl border border-line bg-asphalt-card"
              lang={locale}
            >
              <div className="relative aspect-[16/10] bg-asphalt">
                {media ? (
                  <Image
                    src={media.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                ) : null}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-asphalt-card via-asphalt/20 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-paper">{ride.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{ride.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 text-[0.75rem] leading-relaxed text-steel">{t.hero.imageNote}</p>
    </section>
  );
}
