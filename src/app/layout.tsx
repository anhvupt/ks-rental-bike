import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { siteUrl, type Locale } from "@/data/shop";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D0F12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const headerList = await headers();
  const locale = (headerList.get("x-locale") === "en" ? "en" : "vi") as Locale;

  return (
    <html
      lang={locale}
      className={`${jetbrains.variable} h-full antialiased`}
    >
      <body className={`${jetbrains.className} min-h-full bg-asphalt text-paper`}>
        {children}
      </body>
    </html>
  );
}
