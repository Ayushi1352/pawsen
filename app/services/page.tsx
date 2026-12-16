import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Services } from "@/components/sections/Services";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.servicesBreadcrumb.seo;

export default function ServicesPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.servicesBreadcrumb} globalUI={data.common.globalUI} />
      <Services data={s.Services.variants.PawsenServices1} tone="main" filterable />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
