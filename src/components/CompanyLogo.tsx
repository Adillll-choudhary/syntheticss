import React from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/companyData";

interface CompanyLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function CompanyLogo({
  variant = "light",
  className = "",
}: CompanyLogoProps) {
  const src =
    variant === "dark"
      ? "/images/company-logo-light.webp"
      : "/images/company-logo.webp";

  return (
    <div className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt={COMPANY_INFO.name}
        width={771}
        height={251}
        sizes="180px"
        loading="eager"
        className="h-10 w-auto object-contain sm:h-11"
      />
    </div>
  );
}
