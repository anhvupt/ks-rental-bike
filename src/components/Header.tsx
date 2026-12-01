"use client";

import { useState } from "react";
import type { Copy } from "@/data/copy";
import { pathFor, shop, type Locale } from "@/data/shop";
import { Logo } from "./Logo";

export function Header({ locale, t }: { locale: Locale; t: Copy }) {
  const [open, setOpen] = useState(false);
  const other = locale === "vi" ? "/en" : "/";
  const links = [
    { href: pathFor(locale, "fleet"), label: t.nav.fleet },
    { href: pathFor(locale, "how"), label: t.nav.how },
    { href: pathFor(locale, "rides"), label: t.nav.rides },
    { href: pathFor(locale, "location"), label: t.nav.location },
    { href: pathFor(locale, "faq"), label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-asphalt/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href={pathFor(locale)} aria-label={t.nav.home} className="shrink-0">
          <Logo />
        </a>
        <nav className="hidden items-center gap-6 text-[0.88rem] font-medium tracking-[0.04em] text-steel lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-signal">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={other}
            hrefLang={locale === "vi" ? "en" : "vi"}
            className="rounded-full border border-line px-3 py-1.5 text-xs font-medium tracking-[0.14em] text-steel hover:border-signal hover:text-signal"
            aria-label={t.nav.switchLabel}
          >
            {t.nav.switchCode}
          </a>
          <a
            href={shop.phone.tel}
            className="amber-btn hidden rounded-full px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            {t.nav.call}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-asphalt-mid px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-2 py-2 text-paper hover:bg-asphalt-card"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={shop.phone.tel}
                className="amber-btn mt-1 inline-flex rounded-full px-4 py-2 text-sm font-semibold"
              >
                {t.nav.call}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
