import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Providers } from "@/components/Providers";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Radhe Radhe Synthetics Pvt. Ltd. | Grey Shirting & Knitted Fabric Manufacturer (Est. 2000)",
    template: "%s | Radhe Radhe Synthetics Pvt. Ltd.",
  },
  description:
    "Established Indian textile manufacturer in Bhiwandi & Mumbai exclusively manufacturing grey (unfinished) woven shirting and circular knitted fabrics across 124 machines.",
  keywords: [
    "Radhe Radhe Synthetics",
    "Grey Shirting Manufacturer India",
    "Bhiwandi Textile Mill",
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
