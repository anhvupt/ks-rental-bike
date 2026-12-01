"use client";

import { useState } from "react";
import type { Copy } from "@/data/copy";
import { Reveal } from "./Reveal";

export function FAQ({ t }: { t: Copy }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-amber">{t.faq.eyebrow}</p>
        <h2 className="font-display mt-3 text-[1.75rem] text-paper sm:text-4xl lg:text-5xl">{t.faq.title}</h2>
      </Reveal>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {t.faq.items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const btnId = `faq-btn-${i}`;
          return (
            <Reveal key={item.q} className="py-1">
              <h3>
                <button
                  type="button"
                  id={btnId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-display text-xl leading-snug text-paper">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-lg leading-none text-signal"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className="pb-5 leading-relaxed text-steel"
              >
                {item.a}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
