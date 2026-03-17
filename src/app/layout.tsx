import type { Metadata } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Antalya Kadın Kuaför - ART LİFE & Kadın Kuaför | Konyaaltı",
  description:
    "Konyaaltı'nda güler yüz, samimi sohbet ve profesyonel dokunuşların buluştuğu tek adres. Saç bakım, boya, manikür, pedikür ve gelin saçı hizmetleri. Hemen arayın: 0530 171 17 50",
  keywords: [
    "kuaför konyaaltı",
    "kadın kuaförü antalya",
    "saç boyama konyaaltı",
    "manikür pedikür antalya",
    "gelin saçı antalya",
    "ART LİFE kuaför",
  ],
  openGraph: {
    title: "ART LİFE & Kadın Kuaför | Konyaaltı, Antalya",
    description: siteConfig.subtitle,
    locale: "tr_TR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: siteConfig.name,
  image: "/og-image.jpg",
  telephone: "+905301711750",
  priceRange: "₺₺",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Toroslar Cd. Şükran Hanım Apt. D:14/2",
    addressLocality: "Konyaaltı",
    addressRegion: "Antalya",
    postalCode: "07070",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "48",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${nunito.variable} antialiased bg-[#FAF8F5] text-[#4A3F35]`}
      >
        {children}
      </body>
    </html>
  );
}
