import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type Props = {
  company: CompanyData;
  className?: string;
  tone?: "light" | "dark";
};

export const Logo = ({ company, className = "", tone = "dark" }: Props) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    priority
    className={`block h-[2.5em] w-auto ${className}`}
  />
);
