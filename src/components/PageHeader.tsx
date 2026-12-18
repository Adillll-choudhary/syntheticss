import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/StructuredData";

interface PageHeaderProps {
  pillLabel: string;
  title: string;
  description: string;
  currentPage: string;
  path?: string;
}

export function PageHeader({
  pillLabel,
  title,
  description,
  currentPage,
  path,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1F3A] py-14 text-white sm:py-18">
      {path && <BreadcrumbStructuredData currentPage={currentPage} path={path} />}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(27,107,136,0.28),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_80%,rgba(123,168,59,0.14),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-slate-400"
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-[#94C947]">{currentPage}</span>
        </nav>

        <div className="mt-5 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
            {pillLabel}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
