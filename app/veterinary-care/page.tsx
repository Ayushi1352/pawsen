import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Services } from "@/components/sections/Services";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.veterinaryCareBreadcrumb.seo;

export default function VeterinaryCarePage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.veterinaryCareBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenVetCare1} tone="main" />
      <Services
        data={s.Services.variants.PawsenServices1}
        tone="tint"
        limit={3}
        viewAllUrl={s.Services.variants.PawsenServices1.viewAllUrl}
        viewAllText={s.Services.variants.PawsenServices1.viewAllText}
      />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
