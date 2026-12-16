import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.nutritionPharmacyBreadcrumb.seo;

export default function NutritionPharmacyPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.nutritionPharmacyBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenNutritionPharmacy1} tone="main" reverse />
      <Faq data={s.Faq.variants.PawsenFaq1} tone="tint" limit={3} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
