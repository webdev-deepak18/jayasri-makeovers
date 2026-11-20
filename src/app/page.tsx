import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import BookingInfo from "@/components/BookingInfo";
import Calendar from "@/components/Calendar";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { getPublicBookedDates } from "@/actions/orders";
import en from "@/locales/en.json";

// FAQ markup for Google and AI answer engines, built from the same English copy the FAQ shows.
const faqKeys = [3, 7, 8, 4, 5, 1, 2, 6] as const;
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqKeys.map((n) => ({
    "@type": "Question",
    "name": en[`faq.q${n}` as keyof typeof en],
    "acceptedAnswer": { "@type": "Answer", "text": en[`faq.a${n}` as keyof typeof en] },
  })),
};

export default async function Home() {
  const bookedDates = await getPublicBookedDates();

  return (
    <main className="flex min-h-screen flex-col w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero />
      <Pricing />
      <Portfolio />
      <BookingInfo />
      <Calendar bookedDates={bookedDates} />
      <Testimonial />
      <About />
      <FAQ />
      <div className="h-10 bg-brand-light w-full"></div> {/* Spacer for fixed whatsapp button if added later */}
      <Footer />
    </main>
  );
}
