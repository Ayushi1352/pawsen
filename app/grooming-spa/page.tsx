import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.groomingSpaBreadcrumb.seo;

export default function GroomingSpaPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.groomingSpaBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenGroomingSpa1} tone="main" />
      <BeforeAfter data={s.BeforeAfter.variants.PawsenBeforeAfter1} tone="tint" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
