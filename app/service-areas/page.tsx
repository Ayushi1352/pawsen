import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.serviceAreas.seo;

export default function ServiceAreasPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.serviceAreas} globalUI={data.common.globalUI} />
      <ServiceAreas data={s.ServiceAreas.variants.PawsenServiceAreas1} tone="main" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
