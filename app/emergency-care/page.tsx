import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.emergencyCare.seo;

export default function EmergencyCarePage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.emergencyCare} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyPages.emergencyCare} tone="main" />
      <Faq data={s.Faq.variants.PawsenFaq1} tone="tint" limit={4} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
