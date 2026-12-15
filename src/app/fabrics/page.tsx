import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FabricsCatalogClient } from "@/components/pages/FabricsCatalogClient";

export const metadata: Metadata = {
  title: "Grey Fabrics Portfolio",
  description:
    "Exclusively manufacturing and supplying grey (unfinished) Fancy Grey Shirting Fabrics (100 Sulzer & Rapier looms) and Grey Circular Knitted Fabrics.",
};

export default function FabricsPage() {
  return (
    <>
      <PageHeader
        pillLabel="Grey (Unfinished) Fabrics Only"
        title="Grey Shirting & Circular Knitted Fabrics"
        description="Exclusively grey (unfinished) bulk fabric supply engineered for garment manufacturers, apparel brands, and wholesale converters across India."
        currentPage="Fabrics"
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
