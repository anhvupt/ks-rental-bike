import type { Copy } from "@/data/copy";
import { shop } from "@/data/shop";
import { Reveal } from "./Reveal";

function RevGauge() {
  return (
    <svg
      className="rev-gauge"
      viewBox="0 0 80 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 44 A 32 32 0 0 1 72 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        className="text-paper/15"
      />
      <path
        d="M8 44 A 32 32 0 0 1 72 44"
        fill="none"
        stroke="#F97316"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="0.82 1"
        strokeDashoffset="0"
        opacity="0.95"
      />
      <line
        className="rev-needle"
        x1="40"
        y1="44"
        x2="40"
        y2="16"
        stroke="#FF6B1A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="44" r="3.2" fill="#F3F4F6" />
    </svg>
  );
}

export function Trust({ t }: { t: Copy }) {
  const items = [
    {
      label: t.trust.rating,
      detail: t.trust.reviews,
      href: shop.reviewsUrl,
      extra: t.trust.readReviews,
      meter: true,
    },
    { label: t.trust.hours, detail: shop.hours.display },
    { label: t.trust.address, detail: shop.address.city },
    {
      label: t.trust.phone,
      detail: shop.phone.display,
      href: shop.phone.tel,
    },
  ];

  return (
    <section className="trust-strip border-b border-line bg-asphalt-mid">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={(Math.min(i, 3) + 1) as 1 | 2 | 3}>
            {item.href ? (
              <a
                href={item.href}
                className="block hover:text-signal"
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                target={item.href.startsWith("http") ? "_blank" : undefined}
              >
                <div className="flex items-start gap-3">
                  {item.meter ? <RevGauge /> : null}
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl text-paper">{item.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-steel">
                      {"extra" in item && item.extra ? item.extra : item.detail}
                    </p>
                    {item.meter ? (
                      <span className="rpm-track">
                        <span className="rpm-bar" />
                      </span>
                    ) : null}
                  </div>
                </div>
              </a>
            ) : (
              <div>
                <p className="font-display text-xl text-paper">{item.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-steel">{item.detail}</p>
                <span className="rpm-track">
                  <span className="rpm-bar" />
                </span>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
