"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Factory,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { COMPANY_INFO, type FabricCategory } from "@/lib/companyData";
import { Reveal } from "@/components/MotionPrimitives";

const VALID_CATEGORIES: FabricCategory[] = [
  "Grey Shirting",
  "Polyester Knits",
  "Cotton Fabrics",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");
  const initialCategory: FabricCategory = VALID_CATEGORIES.includes(
    paramCategory as FabricCategory
  )
    ? (paramCategory as FabricCategory)
    : "Grey Shirting";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<FabricCategory>(initialCategory);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F7F7F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Inquiry Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E6EB] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[#0B1F3A]">
                Direct B2B Inquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Share your weave or knit specifications and monthly volume for a
                fast mill-direct quote.
              </p>

              {submitted ? (
                <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-[#E2E6EB] bg-[#F7F7F5] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7BA83B]/15 text-[#7BA83B]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#0B1F3A]">
                    Inquiry Prepared — Thank You, {name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B]">
                    Your bulk request for{" "}
                    <span className="font-semibold text-[#0B1F3A]">
                      {category}
                    </span>
                    {quantity ? ` (${quantity})` : ""} is ready. Dispatch it
                    directly through your email client or connect via WhatsApp
                    for immediate sales desk response.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}?subject=${encodeURIComponent(
                        `B2B Bulk Quote Request: ${category} - ${company || name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nCompany: ${company}\nPhone/WhatsApp: ${phone}\nFabric Category: ${category}\nEstimated Quantity: ${quantity}\n\nMessage:\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#7BA83B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#658D2E]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setCompany("");
                        setPhone("");
                        setQuantity("");
                        setMessage("");
                      }}
                      className="inline-flex items-center rounded-full border border-[#E2E6EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A]"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/70 focus:border-[#1B6B88] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Company Name
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apparel / trading firm"
                        className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/70 focus:border-[#1B6B88] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/70 focus:border-[#1B6B88] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-category"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Fabric Category
                      </label>
                      <select
                        id="inquiry-category"
                        value={category}
                        onChange={(e) =>
                          setCategory(e.target.value as FabricCategory)
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#1B6B88] focus:outline-none"
                      >
                        <option value="Grey Shirting">Grey Shirting</option>
                        <option value="Polyester Knits">Polyester Knits</option>
                        <option value="Cotton Fabrics">Cotton Fabrics</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-quantity"
                      className="block text-xs font-semibold text-[#0B1F3A]"
                    >
                      Estimated Quantity
                    </label>
                    <input
                      id="inquiry-quantity"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g., 1,500 kg shirting or 5 Tonnes polyester knit"
                      className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/70 focus:border-[#1B6B88] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[#0B1F3A]"
                    >
                      Message / Fabric Specifications
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share width, GSM, yarn count, weave/knit pattern, or delivery schedule..."
                      className="mt-1.5 w-full rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/70 focus:border-[#1B6B88] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7BA83B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#658D2E] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Bulk Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right Column: Official Addresses & Contact */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#E2E6EB] bg-white p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] text-[#1B6B88]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                      {COMPANY_INFO.headOffice.label}
                    </h3>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-[#64748B]">
                      <a
                        href={COMPANY_INFO.headOffice.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1B6B88] hover:underline"
                      >
                        {COMPANY_INFO.headOffice.address}
                      </a>
                    </address>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("mumbai", COMPANY_INFO.headOffice.address)
                      }
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B6B88] hover:text-[#0B1F3A]"
                    >
                      {copiedKey === "mumbai" ? (
                        <>
                          <Check className="h-3 w-3 text-[#7BA83B]" />
                          <span className="text-[#7BA83B]">Copied address</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#E2E6EB] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] text-[#7BA83B]">
                    <Factory className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                      {COMPANY_INFO.manufacturingUnit.label}
                    </h3>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-[#64748B]">
                      <a
                        href={COMPANY_INFO.manufacturingUnit.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1B6B88] hover:underline"
                      >
                        {COMPANY_INFO.manufacturingUnit.address}
                      </a>
                    </address>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          "bhiwandi",
                          COMPANY_INFO.manufacturingUnit.address
                        )
                      }
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B6B88] hover:text-[#0B1F3A]"
                    >
                      {copiedKey === "bhiwandi" ? (
                        <>
                          <Check className="h-3 w-3 text-[#7BA83B]" />
                          <span className="text-[#7BA83B]">Copied address</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-3.5 border-t border-[#E2E6EB] pt-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] text-[#1B6B88]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#64748B]">
                        Email
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.primaryEmail}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-[#0B1F3A] hover:text-[#1B6B88]"
                      >
                        {COMPANY_INFO.primaryEmail}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                        className="mt-0.5 block truncate text-xs text-[#64748B] hover:text-[#1B6B88]"
                      >
                        {COMPANY_INFO.secondaryEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EB] bg-[#F7F7F5] text-[#7BA83B]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#64748B]">
                        Phone / WhatsApp
                      </div>
                      <a
                        href={COMPANY_INFO.telHref}
                        className="mt-0.5 inline-block font-mono text-sm font-semibold text-[#0B1F3A] hover:text-[#1B6B88]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E6EB] pt-5">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B6B88]"
                >
                  <MessageCircle className="h-4 w-4 text-[#94C947]" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
