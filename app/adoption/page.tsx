import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Cases } from "@/components/sections/Cases";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.petAdoptionBreadcrumb.seo;

export default function PetAdoptionPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.petAdoptionBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenPetAdoption1} tone="main" />
      <Cases data={s.Cases.variants.PawsenCases1} tone="tint" limit={3} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
