import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.faq.seo;

export default function FaqPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.faq} globalUI={data.common.globalUI} />
      <Faq data={s.Faq.variants.PawsenFaq1} tone="main" filterable />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
