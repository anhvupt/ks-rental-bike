import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy } from "@/data/copy";
import { isLocale, shop, siteUrl, type Locale } from "@/data/shop";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return [{ locale: "vi" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const t = getCopy(locale);
  const url = siteUrl();
  const canonical = locale === "vi" ? url : `${url}/en`;
  const alternateVi = url;
  const alternateEn = `${url}/en`;

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical,
      languages: {
        vi: alternateVi,
        en: alternateEn,
        "x-default": alternateVi,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "vi" ? "vi_VN" : "en_US",
      url: canonical,
      siteName: shop.name,
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: shop.heroImage,
          width: 1280,
          height: 720,
          alt: t.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [shop.heroImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return children;
}
