import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/companyData";
import { CompanyLogo } from "./CompanyLogo";
import { Reveal } from "./MotionPrimitives";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B1F3A] text-slate-300">
      {/* Editorial Reaching Hands & Woven Thread Centerpiece with RADHE RADHE Background */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#0B1F3A]">
        <Reveal>
          <div className="relative mx-auto flex h-48 w-full max-w-6xl items-center justify-center overflow-hidden bg-[#0B1F3A] sm:h-64 lg:h-80">
            {/* Layer 1: Giant architectural background wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
            >
              <span className="font-heading text-[12vw] font-extrabold uppercase leading-none tracking-[0.04em] text-white/[0.16] whitespace-nowrap xl:text-[152px]">
                RADHE RADHE
              </span>
            </div>

            {/* Layer 2: Direct sibling Image with mix-blend-lighten (no isolating wrapper) */}
            <Image
              src="/images/footer-hands-thread.webp"
              alt="Fine-line reaching hands connected by woven green and teal textile thread"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover object-center mix-blend-lighten"
            />

            {/* Layer 3: Subtle edge fade into #0B1F3A footer */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-transparent to-[#0B1F3A]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/45 via-transparent to-[#0B1F3A]/80"
              aria-hidden="true"
            />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <CompanyLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/85">
              Established in 2000, Radhe Radhe Synthetics Pvt. Ltd. exclusively
              manufactures and supplies grey (unfinished) shirting and circular
              knitted fabrics across 124 machines in Bhiwandi.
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
              <div>
                <span className="font-semibold text-white">Mumbai: </span>
                {COMPANY_INFO.headOffice.address}
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7BA83B]" />
              <div>
                <span className="font-semibold text-white">Bhiwandi Mill: </span>
                {COMPANY_INFO.manufacturingUnit.address}
              </div>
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
              <span className="font-mono">{COMPANY_INFO.phonePlaceholder}</span>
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
