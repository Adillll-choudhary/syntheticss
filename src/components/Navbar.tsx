"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/companyData";
import { CompanyLogo } from "./CompanyLogo";

const LEFT_LINKS = NAV_LINKS.slice(0, 4); // Home, Fabrics, Infrastructure, About
const RIGHT_LINKS = NAV_LINKS.slice(4); // FAQ, Contact

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setPastHero(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const isTransparent = isHome && !pastHero && !mobileOpen;

  const renderNavLink = (link: (typeof NAV_LINKS)[number]) => {
    const active =
      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

    return (
      <Link
        key={link.href}
        href={link.href}
        className={`relative py-1 text-sm font-medium whitespace-nowrap transition-colors ${
          isTransparent
            ? active
              ? "font-semibold text-[#94C947]"
              : "text-white/90 hover:text-[#94C947]"
            : active
              ? "font-semibold text-[#1B6B88]"
              : "text-[#0B1F3A]/85 hover:text-[#1B6B88]"
        }`}
      >
        {link.label}
        {active && (
          <span
            className={`absolute right-0 -bottom-[2px] left-0 h-[2px] rounded-full ${
              isTransparent ? "bg-[#94C947]" : "bg-[#7BA83B]"
            }`}
            aria-hidden="true"
          />
        )}
      </Link>
    );
  };

  return (
    <header
      className={`${
        isHome ? "fixed top-0 right-0 left-0" : "sticky top-0"
      } z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "border-b border-white/10 bg-gradient-to-b from-[#0B1F3A]/45 to-transparent"
          : "border-b border-[#E2E6EB]/90 bg-white/95 shadow-xs backdrop-blur-md"
      }`}
    >
      <div className="mx-auto grid h-18 max-w-[1440px] grid-cols-3 items-center gap-4 px-4 sm:px-8 lg:px-10">
        {/* LEFT: Desktop primary links | Mobile hamburger */}
        <div className="flex items-center justify-start">
          <nav
            aria-label="Primary Navigation Left"
            className="hidden lg:flex items-center gap-6"
          >
            {LEFT_LINKS.map(renderNavLink)}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex lg:hidden items-center justify-center rounded-lg border p-2 transition-colors ${
              isTransparent
                ? "border-white/35 bg-[#0B1F3A]/45 text-white"
                : "border-[#E2E6EB] bg-[#F7F7F5] text-[#0B1F3A]"
            }`}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* CENTER: Official Logo */}
        <div className="flex items-center justify-center">
          <Link
            href="/"
            className="flex items-center justify-center focus:outline-none"
            aria-label={COMPANY_INFO.name}
          >
            <CompanyLogo variant={isTransparent ? "dark" : "light"} />
            <span className="sr-only">{COMPANY_INFO.name}</span>
          </Link>
        </div>

        {/* RIGHT: Desktop remaining links + WhatsApp + Contact Us | Mobile Contact CTA */}
        <div className="flex items-center justify-end gap-5">
          <nav
            aria-label="Primary Navigation Right"
            className="hidden lg:flex items-center gap-6"
          >
            {RIGHT_LINKS.map(renderNavLink)}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isTransparent
                  ? "border-white/35 bg-[#0B1F3A]/45 text-white hover:bg-[#0B1F3A]/70"
                  : "border-[#E2E6EB] bg-[#F7F7F5] text-[#0B1F3A] hover:border-[#1B6B88]/40 hover:bg-[#EFF2F5]"
              }`}
              aria-label="WhatsApp quick chat"
            >
              <MessageCircle
                className={`h-3.5 w-3.5 ${
                  isTransparent ? "text-[#94C947]" : "text-[#1B6B88]"
                }`}
              />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#7BA83B] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#658D2E] sm:px-5 sm:py-2.5"
            >
              Contact Us
            </Link>
          </div>

          <Link
            href="/contact"
            className="inline-flex sm:hidden items-center justify-center rounded-full bg-[#7BA83B] px-3.5 py-1.5 text-[11px] font-semibold text-white"
          >
            Quote
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E6EB] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-[#EFF2F5] font-semibold text-[#1B6B88]"
                      : "text-[#0B1F3A] hover:bg-[#F7F7F5]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-[#E2E6EB]">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#7BA83B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#658D2E]"
              >
                Contact Us
              </Link>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E6EB] bg-[#F7F7F5] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A]"
              >
                <MessageCircle className="h-4 w-4 text-[#1B6B88]" />
                <span>WhatsApp Quick Chat</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
