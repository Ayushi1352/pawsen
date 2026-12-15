import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Cases } from "@/components/sections/Cases";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.cases.seo;

export default function CasesPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.cases} globalUI={data.common.globalUI} />
      <Cases data={s.Cases.variants.PawsenCases1} tone="main" filterable />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
