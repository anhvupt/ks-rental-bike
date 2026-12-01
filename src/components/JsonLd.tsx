import { localBusinessJsonLd } from "@/lib/jsonld";
import type { Locale } from "@/data/shop";

export function JsonLd({ locale }: { locale: Locale }) {
  const data = localBusinessJsonLd(locale);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
