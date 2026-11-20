"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// Google Analytics, skipped on /admin so our own dashboard use doesn't count as visitors.
export default function Analytics() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-JPBEXD9RLR"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-JPBEXD9RLR');
        `}
      </Script>
    </>
  );
}
