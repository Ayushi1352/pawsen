import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Plans } from "@/components/sections/Plans";
import { Why } from "@/components/sections/Why";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.wellnessPlans.seo;

export default function WellnessPlansPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.wellnessPlans} globalUI={data.common.globalUI} />
      <Plans data={s.Plans.variants.PawsenPlans1} tone="main" />
      <Why data={s.Why.variants.PawsenWhy1} tone="tint" />
      <Faq data={s.Faq.variants.PawsenFaq1} tone="main" limit={4} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
