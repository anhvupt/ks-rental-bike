"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Copy } from "@/data/copy";
import {
  formatVnd,
  shop,
  type FleetId,
  type Locale,
} from "@/data/shop";
import { Reveal } from "./Reveal";
import { SpeedStreaks } from "./SpeedStreaks";

const ALL = "all" as const;
type Filter = typeof ALL | FleetId;

export function Fleet({ locale, t }: { locale: Locale; t: Copy }) {
  const [filter, setFilter] = useState<Filter>(ALL);
  const filters: { id: Filter; label: string }[] = [
    { id: ALL, label: t.fleet.filterAll },
    { id: "scooter", label: t.fleet.filters.scooter },
    { id: "manual", label: t.fleet.filters.manual },
    { id: "semiauto", label: t.fleet.filters.semiauto },
    { id: "cc50", label: t.fleet.filters.cc50 },
  ];

  const items = useMemo(
    () => shop.fleet.filter((item) => filter === ALL || item.id === filter),
    [filter],
  );

  return (
    <section id="fleet" className="mx-auto max-w-6xl scroll-mt-24 overflow-x-clip px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-amber">{t.fleet.eyebrow}</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-pine sm:text-5xl">
          {t.fleet.title}
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">{t.fleet.lead}</p>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={t.fleet.title}>
        {filters.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`filter-btn rounded-full px-4 py-2 text-sm transition ${
                active
                  ? "bg-pine text-mist"
                  : "border border-stone bg-mist text-ink-soft hover:border-pine hover:text-pine"
              }`}
              onClick={() => setFilter(btn.id)}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {items.map((item, i) => {
          const copy = t.fleet.items[item.id];
          const rate = shop.demo.ratesVnd[item.id];
          return (
            <Reveal
              key={item.id}
              as="article"
              delay={(Math.min(i, 3) + 1) as 1 | 2 | 3}
              className="card-lift overflow-hidden rounded-3xl border border-stone bg-mist"
            >
              <div className="fleet-shot relative aspect-[4/3] overflow-hidden bg-pine-deep">
                <Image
                  src={item.image}
                  alt={item.imageAlt[locale]}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="fleet-surge object-cover"
                />
                <SpeedStreaks />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl text-pine">{copy.name}</h3>
                  <div className="text-right">
                    <p className="font-display text-xl text-pine">
                      {formatVnd(locale, rate)}
                      <span className="ml-1 text-sm font-normal text-ink-soft">
                        {t.fleet.perDay}
                      </span>
                    </p>
                    {shop.demo.enabled ? (
                      <p className="mt-0.5 text-[0.7rem] uppercase tracking-[0.12em] text-amber">
                        {t.fleet.sampleLabel}
                      </p>
                    ) : null}
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink-soft">{copy.blurb}</p>
                <a
                  href={shop.phone.tel}
                  className="mt-5 inline-flex text-sm font-medium text-pine underline decoration-amber/70"
                >
                  {t.fleet.ask}
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
