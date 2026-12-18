import React from "react";
import { COMPANY_INFO, FAQ_ITEMS, SITE_URL } from "@/lib/companyData";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const ROOT_SCHEMA_GRAPH: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_INFO.name,
      url: SITE_URL,
      logo: `${SITE_URL}/images/company-logo.webp`,
      foundingDate: String(COMPANY_INFO.established),
      founder: {
        "@type": "Person",
        name: COMPANY_INFO.founder,
      },
      email: COMPANY_INFO.primaryEmail,
      telephone: COMPANY_INFO.schemaTelephone,
      description:
        "B2B textile manufacturer established in 2000 exclusively producing grey (unfinished) woven shirting and circular knitted fabrics across 100 Sulzer & Rapier looms and 24 circular knitting machines in Bhiwandi.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: COMPANY_INFO.schemaTelephone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Grey (Unfinished) Textile Manufacturing Divisions",
        itemListElement: [
          { "@id": `${SITE_URL}/#service-weaving` },
          { "@id": `${SITE_URL}/#service-knitting` },
        ],
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#head-office`,
      name: `${COMPANY_INFO.name} — Head Office (Mumbai)`,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      image: `${SITE_URL}/images/company-logo.webp`,
      email: COMPANY_INFO.primaryEmail,
      telephone: COMPANY_INFO.schemaTelephone,
      url: SITE_URL,
      hasMap: COMPANY_INFO.headOffice.mapsUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "5th Floor, Office No. 508, Accord Classic, Village Pahadi Eksar, Next to Anupam Theatre, Goregaon East",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400063",
        addressCountry: "IN",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#bhiwandi-mill`,
      name: `${COMPANY_INFO.name} — Manufacturing Unit (Bhiwandi)`,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      image: `${SITE_URL}/images/weaving-mill-floor.webp`,
      email: COMPANY_INFO.primaryEmail,
      telephone: COMPANY_INFO.schemaTelephone,
      url: `${SITE_URL}/infrastructure`,
      hasMap: COMPANY_INFO.manufacturingUnit.mapsUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Survey No. 22/27, Gala No. 1, Warghede Compound (Near Laxmi Compound), Opposite Indian Oil Petrol Pump, Shelar, Bhiwandi-Wada Road, Khoni",
        addressLocality: "Bhiwandi, Thane",
        addressRegion: "Maharashtra",
        postalCode: "421308",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-weaving`,
      name: "Grey Woven Fancy Shirting",
      serviceType: "B2B Grey (Unfinished) Woven Shirting Manufacturing",
      description:
        "Exclusively grey (unfinished) polyester and cotton woven shirting manufactured across 100 looms (Sulzer PU looms and Rapier SM-93) at 3.5–4 lakh metres/month capacity with 500 kg MOQ.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "IN",
      url: `${SITE_URL}/fabrics?division=weaving`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-knitting`,
      name: "Grey Circular Knitted Fabrics",
      serviceType: "B2B Grey (Unfinished) Circular Knit Fabric Manufacturing",
      description:
        "Exclusively grey (unfinished) polyester and cotton Single Jersey and Double Jersey knitted fabrics produced on 24 circular knitting machines (Wellknit, Pai Lung, Bai Yuan, Welltex, Unitex) at 50–60 tonnes/month capacity with 1 tonne MOQ.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "IN",
      url: `${SITE_URL}/fabrics?division=knitting`,
    },
  ],
};

export function RootStructuredData() {
  return <JsonLdScript data={ROOT_SCHEMA_GRAPH} />;
}

export function FaqStructuredData() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLdScript data={schema} />;
}

export function BreadcrumbStructuredData({
  currentPage,
  path,
}: {
  currentPage: string;
  path: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: currentPage,
        item: `${SITE_URL}${path}`,
      },
    ],
  };

  return <JsonLdScript data={schema} />;
}
