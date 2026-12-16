import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.facilitiesBreadcrumb.seo;

export default function FacilitiesPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.facilitiesBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenFacilities1} tone="main" />
      <Gallery data={s.Gallery.variants.PawsenGallery1} tone="tint" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
