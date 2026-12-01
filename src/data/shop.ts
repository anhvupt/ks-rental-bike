export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export type FleetId = "scooter" | "manual" | "semiauto" | "cc50";

/**
 * All shop facts and demo switches live here.
 * Verified fields come from research.md (1 Dec 2026).
 * Anything under `demo` is sample data for the live preview
 * and must stay labelled in the UI until the owner confirms it.
 */
export const shop = {
  name: "KS RENTAL BIKE - DALAT",
  shortName: "KS Rental Bike",
  localeName: {
    vi: "KS Rental Bike Đà Lạt",
    en: "KS Rental Bike Da Lat",
  },
  address: {
    street: "37 Đường Thiện Ý",
    ward: "Xuân Hương",
    city: "Đà Lạt",
    province: "Lâm Đồng",
    country: "VN",
    countryName: "Việt Nam",
    full: "37 Đường Thiện Ý, Xuân Hương, Đà Lạt, Lâm Đồng",
    fullEn: "37 Thien Y Street, Xuan Huong, Da Lat, Lam Dong, Vietnam",
    lat: 11.9376512,
    lng: 108.4245236,
    plusCode: "7P3CWCQF+3R",
  },
  mapsUrl:
    "https://www.google.com/maps/place/KS+RENTAL+BIKE+-+DALAT/@11.9376512,108.4245236,17z/data=!3m1!4b1!4m6!3m5!1s0x3171130071bc874b:0x706b1525a01702c6!8m2!3d11.9376512!4d108.4245236!16s%2Fg%2F11z0lc7wxw",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=KS+RENTAL+BIKE+-+DALAT,+37+%C4%90%C6%B0%E1%BB%9Dng+Thi%E1%BB%87n+%C3%9D,+Xu%C3%A2n+H%C6%B0%C6%A1ng,+%C4%90%C3%A0+L%E1%BA%A1t&ll=11.9376512,108.4245236&z=16&hl=vi&output=embed",
  reviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJS4e8cQATcTERxgIXoCUVa3A&q=KS+RENTAL+BIKE+-+DALAT",
  placeId: "ChIJS4e8cQATcTERxgIXoCUVa3A",
  facebookUrl: "https://www.facebook.com/share/19CJsCAFvZ/?mibextid=wwXIfr",
  phone: {
    e164: "+84868319999",
    tel: "tel:+84868319999",
    display: "+84 868 319 999",
    displayVi: "0868 319 999",
  },
  hours: {
    opens: "07:00",
    closes: "20:00",
    display: "07:00 – 20:00",
    days: "Mo,Tu,We,Th,Fr,Sa,Su" as const,
    schemaDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ] as const,
  },
  rating: {
    value: 4.9,
    count: 108,
    source: "Google",
  },
  fleet: [
    {
      id: "scooter" as const,
      image: "/images/fleet-scooter.webp",
      imageAlt: {
        vi: "Xe tay ga trên phố đá sương mù ở Đà Lạt — hình minh họa",
        en: "An automatic scooter on a misty cobbled street in Da Lat — illustrative",
      },
    },
    {
      id: "manual" as const,
      image: "/images/fleet-manual.webp",
      imageAlt: {
        vi: "Xe côn trên đèo thông sương mù ở Đà Lạt — hình minh họa",
        en: "A manual motorcycle on a misty pine pass in Da Lat — illustrative",
      },
    },
    {
      id: "semiauto" as const,
      image: "/images/fleet-scooter.webp",
      imageAlt: {
        vi: "Xe máy trên đường Đà Lạt — hình minh họa",
        en: "A motorbike on a Da Lat road — illustrative",
      },
    },
    {
      id: "cc50" as const,
      image: "/images/fleet-lake.webp",
      imageAlt: {
        vi: "Xe 50cc bên hồ thông buổi sáng ở Đà Lạt — hình minh họa",
        en: "A small 50cc-style scooter by a misty highland lake in Da Lat — illustrative",
      },
    },
  ],
  rides: [
    {
      id: "ta-nung",
      image: "/images/fleet-manual.webp",
    },
    {
      id: "cau-dat",
      image: "/images/hero-pine-road.webp",
    },
    {
      id: "tuyen-lam",
      image: "/images/fleet-lake.webp",
    },
  ],
  heroImage: "/images/hero-pine-road.webp",
  /**
   * Sample-only switches. Flip `enabled` to false and replace rates
   * once the owner sends the official card.
   */
  demo: {
    enabled: true,
    ratesVnd: {
      scooter: 150_000,
      manual: 250_000,
      semiauto: 120_000,
      cc50: 100_000,
    } satisfies Record<FleetId, number>,
    whatsappUrl: "https://wa.me/84868319999",
    zaloUrl: "https://zalo.me/0868319999",
    deliveryInCentre: true,
  },
} as const;

export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function formatVnd(locale: Locale, amount: number) {
  const formatted = new Intl.NumberFormat("vi-VN").format(amount);
  return locale === "vi" ? `${formatted} ₫` : `${formatted} VND`;
}

export function pathFor(locale: Locale, hash = "") {
  const base = locale === defaultLocale ? "/" : `/${locale}`;
  return hash ? `${base}#${hash}` : base;
}

export function alternatePath(locale: Locale, currentPath: string) {
  const other: Locale = locale === "vi" ? "en" : "vi";
  const trimmed = currentPath.replace(/^\/(vi|en)(?=\/|$)/, "") || "/";
  if (other === defaultLocale) return trimmed === "/" ? "/" : trimmed;
  return trimmed === "/" ? `/${other}` : `/${other}${trimmed}`;
}

export function isLocale(value: string): value is Locale {
  return value === "vi" || value === "en";
}
