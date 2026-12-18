import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/companyData";
import { CompanyLogo } from "./CompanyLogo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <CompanyLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/85">
              Established in 2000, Radhe Radhe Synthetics Pvt. Ltd.
              manufactures unfinished grey shirting and circular knitted fabrics
              across 100 looms and 24 circular knitting machines in Bhiwandi.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#7BA83B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#658D2E]"
              >
                <span>Request Bulk Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/50"
              >
                WhatsApp Desk
              </a>
            </div>
          </div>

          {/* Sitemap Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94C947]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Mill Locations Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94C947]">
              Offices &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7BA83B]" />
              <address className="not-italic">
                <span className="font-semibold text-white">Mumbai: </span>
                <a
                  href={COMPANY_INFO.headOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-white hover:decoration-[#94C947]"
                >
                  {COMPANY_INFO.headOffice.address}
                </a>
              </address>
            </div>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7BA83B]" />
              <address className="not-italic">
                <span className="font-semibold text-white">Bhiwandi Mill: </span>
                <a
                  href={COMPANY_INFO.manufacturingUnit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-white hover:decoration-[#94C947]"
                >
                  {COMPANY_INFO.manufacturingUnit.address}
                </a>
              </address>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Mail className="h-4 w-4 shrink-0 text-[#1B6B88]" />
              <a
                href={`mailto:${COMPANY_INFO.primaryEmail}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.primaryEmail}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Phone className="h-4 w-4 shrink-0 text-[#1B6B88]" />
              <a
                href={COMPANY_INFO.telHref}
                className="font-mono hover:text-white"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div>© 2026 Radhe Radhe Synthetics Pvt. Ltd. All rights reserved.</div>
          <div>
            Crafted by{" "}
            <a
              href="https://coldunestudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#94C947]"
            >
              Coldune Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
