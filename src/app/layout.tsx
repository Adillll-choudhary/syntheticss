import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Providers } from "@/components/Providers";
import { RootStructuredData } from "@/components/StructuredData";
import { COMPANY_INFO, SITE_URL } from "@/lib/companyData";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Radhe Radhe Synthetics | Grey Fabric Manufacturer Bhiwandi",
    template: "%s | Radhe Radhe Synthetics",
  },
  description:
    "B2B grey (unfinished) fabric manufacturer since 2000. 100 Sulzer & Rapier looms & 24 circular knitting machines in Bhiwandi, Mumbai. Bulk MOQ supply.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title: "Radhe Radhe Synthetics | Grey Fabric Manufacturer Bhiwandi",
    description:
      "B2B grey (unfinished) fabric manufacturer since 2000. 100 Sulzer & Rapier looms & 24 circular knitting machines in Bhiwandi, Mumbai. Bulk MOQ supply.",
    images: [
      {
        url: "/images/weaving-mill-floor.webp",
        width: 1344,
        height: 756,
        alt: "Radhe Radhe Synthetics Bhiwandi Grey Weaving & Knitting Mill",
      },
      {
        url: "/images/company-logo.webp",
        width: 247,
        height: 240,
        alt: COMPANY_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radhe Radhe Synthetics | Grey Fabric Manufacturer Bhiwandi",
    description:
      "B2B grey (unfinished) fabric manufacturer since 2000. 100 Sulzer & Rapier looms & 24 circular knitting machines in Bhiwandi, Mumbai.",
    images: ["/images/weaving-mill-floor.webp"],
  },
  keywords: [
    "Radhe Radhe Synthetics",
    "Grey Fabric Manufacturer Bhiwandi",
    "Grey Shirting Manufacturer India",
    "Circular Knitted Fabric Manufacturer",
    "Sulzer PU Looms Shirting",
    "Polyester Cotton Grey Fabric B2B",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} scroll-smooth`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-textile-macro.webp"
        />
        <RootStructuredData />
      </head>
      <body className="flex min-h-screen flex-col bg-[#F7F7F5] text-[#0B1F3A] antialiased selection:bg-[#7BA83B]/20 selection:text-[#0B1F3A]">
        <Providers>
          <Navbar />
          <main className="relative flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
