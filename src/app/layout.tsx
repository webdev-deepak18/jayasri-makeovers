import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";
import MobileContainer from "@/components/layout/MobileContainer";
import { LanguageProvider } from "@/context/LanguageContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

const description = "Makeup artist in Bangalore for baby showers (seemantha), weddings, engagements and functions. Simple makeover ₹3,000, HD bridal ₹5,000, saree draping + hairstyle ₹1,000. I come to your home, party hall or kalyana mantapa. ISO certified.";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jayasrimakeovers.in'),
  title: "Jayasri Makeovers | Makeup Artist in Bangalore: Bridal, Baby Shower & Saree Draping",
  description,
  keywords: ["makeup artist bangalore", "baby shower makeup bangalore", "seemantha makeup", "saree draping bangalore", "simple makeup bangalore", "party makeup artist", "bridal makeup artist bangalore", "hd bridal makeup", "jayasri makeovers"],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Jayasri Makeovers | Makeup Artist in Bangalore",
    description,
    url: "https://www.jayasrimakeovers.in",
    siteName: "Jayasri Makeovers",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.jayasrimakeovers.in/og-image.jpg", width: 1200, height: 630, alt: "Jayasri Makeovers, makeup artist in Bangalore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayasri Makeovers | Makeup Artist in Bangalore",
    description,
    images: ["https://www.jayasrimakeovers.in/og-image.jpg"],
  },
};

const offer = (name: string, price: number, desc: string) => ({
  "@type": "Offer",
  "price": price,
  "priceCurrency": "INR",
  "itemOffered": { "@type": "Service", "name": name, "description": desc },
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": "https://www.jayasrimakeovers.in/#business",
  "name": "Jayasri Makeovers",
  "image": "https://www.jayasrimakeovers.in/og-image.jpg",
  "logo": "https://www.jayasrimakeovers.in/icon.png",
  "url": "https://www.jayasrimakeovers.in",
  "telephone": "+918867052945",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bengaluru",
    "addressRegion": "Karnataka",
    "addressCountry": "IN"
  },
  "areaServed": { "@type": "City", "name": "Bengaluru" },
  "description": description,
  "priceRange": "₹1,000 - ₹5,000",
  "currenciesAccepted": "INR",
  "paymentAccepted": "UPI, PhonePe",
  "knowsLanguage": ["en", "kn"],
  "sameAs": ["https://www.instagram.com/jayasrimakeovers/"],
  "founder": {
    "@type": "Person",
    "name": "Jayasri",
    "jobTitle": "ISO Certified Makeup Artist"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Makeup packages",
    "itemListElement": [
      offer("Simple Makeover", 3000, "Simple makeup + hairstyle + saree draping. Best for baby showers (seemantha), functions and parties."),
      offer("Semi-Bridal HD Makeover", 4000, "Semi-HD makeup + hairstyle + saree draping. For engagements and receptions."),
      offer("HD Bridal Makeover", 5000, "HD bridal makeup + hairstyle + saree draping, with a free half-face trial demo for brides."),
      offer("Saree Draping + Hairstyle", 1000, "Saree draping and hairstyle only."),
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body
        className={`${playfair.variable} ${poppins.variable} antialiased bg-neutral-100 text-neutral-900`}
      >
        <Analytics />
        <LanguageProvider>
          <MobileContainer>{children}</MobileContainer>
        </LanguageProvider>
      </body>
    </html>
  );
}
