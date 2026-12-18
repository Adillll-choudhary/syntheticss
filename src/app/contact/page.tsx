import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/pages/ContactFormClient";

import { SITE_URL } from "@/lib/companyData";

export const metadata: Metadata = {
  title: "Bulk Quote & Contact Desk",
  description:
    "Request grey shirting or circular knitted fabric samples and bulk quotes. Contact Goregaon East Mumbai office & Bhiwandi mill at +91 9769665899.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Bulk Quote & Contact Desk | Radhe Radhe Synthetics",
    description:
      "Direct B2B sales desk for bulk grey fabric procurement in Goregaon East, Mumbai and Bhiwandi.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bulk Quote & Contact Desk | Radhe Radhe Synthetics",
    description:
      "Direct B2B sales desk for bulk grey fabric procurement in Goregaon East, Mumbai and Bhiwandi.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        pillLabel="Direct B2B Inquiry"
        title="Request Samples or Bulk Production Quotes"
        description="Connect directly with our Mumbai sales desk and Bhiwandi manufacturing team for swatches, capacity allocation, and bulk pricing."
        currentPage="Contact"
        path="/contact"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#64748B]">
            Loading inquiry form...
          </div>
        }
      >
        <ContactFormClient />
      </Suspense>
    </>
  );
}
