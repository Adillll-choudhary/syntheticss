import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FabricsCatalogClient } from "@/components/pages/FabricsCatalogClient";

import { SITE_URL } from "@/lib/companyData";

export const metadata: Metadata = {
  title: "Grey Shirting & Knitted Fabrics Catalog",
  description:
    "Bulk unfinished grey woven fancy shirting (500 kg MOQ) and circular knitted polyester & cotton fabrics (1 Tonne MOQ) from Bhiwandi.",
  alternates: { canonical: "/fabrics" },
  openGraph: {
    title: "Grey Shirting & Knitted Fabrics Catalog | Radhe Radhe Synthetics",
    description:
      "Bulk unfinished grey woven shirting (500 kg MOQ) and circular knitted fabrics (1 Tonne MOQ).",
    url: `${SITE_URL}/fabrics`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grey Shirting & Knitted Fabrics Catalog | Radhe Radhe Synthetics",
    description:
      "Bulk unfinished grey woven shirting (500 kg MOQ) and circular knitted fabrics (1 Tonne MOQ).",
  },
};

export default function FabricsPage() {
  return (
    <>
      <PageHeader
        pillLabel="Grey (Unfinished) Fabrics Only"
        title="Grey Shirting & Circular Knitted Fabrics"
        description="Exclusively grey (unfinished) bulk fabric supply engineered for garment manufacturers, apparel brands, and wholesale converters across India."
        currentPage="Fabrics"
        path="/fabrics"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#64748B]">
            Loading fabric specifications...
          </div>
        }
      >
        <FabricsCatalogClient />
      </Suspense>
    </>
  );
}
