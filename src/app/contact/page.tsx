import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/pages/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact & Bulk Quote",
  description:
    "Request samples or bulk quotes for grey shirting and circular knitted fabrics. Offices in Goregaon East, Mumbai and Manufacturing Unit in Bhiwandi.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        pillLabel="Direct B2B Inquiry"
        title="Request Samples or Bulk Production Quotes"
        description="Connect directly with our Mumbai sales desk and Bhiwandi manufacturing team for swatches, capacity allocation, and bulk pricing."
        currentPage="Contact"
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
