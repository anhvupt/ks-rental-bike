import { DemoBanner } from "@/components/DemoBanner";
import { FAQ } from "@/components/FAQ";
import { Fleet } from "@/components/Fleet";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowTo } from "@/components/HowTo";
import { JsonLd } from "@/components/JsonLd";
import { Location } from "@/components/Location";
import { Rides } from "@/components/Rides";
import { StickyBar } from "@/components/StickyBar";
import { Trust } from "@/components/Trust";
import { getCopy } from "@/data/copy";
import { isLocale, type Locale } from "@/data/shop";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getCopy(locale);

  return (
    <>
      <JsonLd locale={locale} />
      <DemoBanner t={t} />
      <Header locale={locale} t={t} />
      <main>
        <Hero locale={locale} t={t} />
        <Trust t={t} />
        <Fleet locale={locale} t={t} />
        <HowTo t={t} />
        <Rides locale={locale} t={t} />
        <Location locale={locale} t={t} />
        <FAQ t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <StickyBar t={t} />
    </>
  );
}
