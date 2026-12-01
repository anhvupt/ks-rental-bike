import { shop, siteUrl, type Locale } from "@/data/shop";

export function localBusinessJsonLd(locale: Locale) {
  const url = siteUrl();
  const pageUrl = locale === "vi" ? url : `${url}/en`;
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRental", "LocalBusiness", "MotorcycleRental"],
    "@id": `${url}/#business`,
    name: shop.name,
    alternateName: shop.localeName[locale],
    url: pageUrl,
    inLanguage: locale,
    description:
      locale === "vi"
        ? "Cửa hàng cho thuê xe máy, xe tay ga, xe côn, xe số và xe 50cc tại Đà Lạt."
        : "Motorbike, scooter, manual, semi-auto and 50cc rental in Da Lat, Vietnam.",
    telephone: shop.phone.display,
    image: `${url}${shop.heroImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: shop.address.street,
      addressLocality: shop.address.city,
      addressRegion: shop.address.province,
      addressCountry: shop.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: shop.address.lat,
      longitude: shop.address.lng,
    },
    hasMap: shop.mapsUrl,
    sameAs: [shop.facebookUrl, shop.mapsUrl, shop.reviewsUrl],
    openingHoursSpecification: shop.hours.schemaDays.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens: shop.hours.opens,
      closes: shop.hours.closes,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: shop.rating.value,
      reviewCount: shop.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
  };
}
