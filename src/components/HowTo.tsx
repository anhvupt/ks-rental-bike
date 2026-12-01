import type { Copy } from "@/data/copy";
import { Reveal } from "./Reveal";

export function HowTo({ t }: { t: Copy }) {
  const notes = [
    { title: t.how.depositTitle, body: t.how.deposit },
    { title: t.how.gearTitle, body: t.how.gear },
    { title: t.how.deliveryTitle, body: t.how.delivery },
  ];

  return (
    <section id="how" className="how-section relative scroll-mt-24 overflow-x-clip bg-asphalt-mid text-paper">
      <div className="lane-rush" aria-hidden="true">
        <span />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-signal">
            {t.how.eyebrow}
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-[1.75rem] sm:text-4xl lg:text-5xl">{t.how.title}</h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {t.how.steps.map((step, i) => (
            <Reveal key={step.n} as="li" delay={(i + 1) as 1 | 2 | 3}>
              <p className="font-display text-4xl text-signal">{step.n}</p>
              <h3 className="font-display mt-3 text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-steel">{step.body}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {notes.map((note, i) => (
            <Reveal
              key={note.title}
              delay={(Math.min(i, 2) + 1) as 1 | 2 | 3}
              className="rounded-2xl border border-line bg-asphalt/70 p-5"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-signal">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{note.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
