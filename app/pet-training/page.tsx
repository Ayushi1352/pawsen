import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Process } from "@/components/sections/Process";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.petTrainingBreadcrumb.seo;

export default function PetTrainingPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.petTrainingBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenPetTraining1} tone="main" />
      <Process data={s.Process.variants.PawsenProcess1} tone="tint" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
