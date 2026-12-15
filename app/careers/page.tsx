import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Careers } from "@/components/sections/Careers";
import { Values } from "@/components/sections/Values";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.careers.seo;

export default function CareersPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.careers} globalUI={data.common.globalUI} />
      <Careers data={s.Careers.variants.PawsenCareers1} tone="main" />
      <Values data={s.Values.variants.PawsenValues1} tone="tint" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
