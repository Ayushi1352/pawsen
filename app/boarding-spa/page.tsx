import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.petBoardingBreadcrumb.seo;

export default function PetBoardingPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.petBoardingBreadcrumb} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyOverview.variants.PawsenPetBoarding1} tone="main" reverse />
      <BeforeAfter data={s.BeforeAfter.variants.PawsenBeforeAfter1} tone="tint" />
      <Gallery data={s.Gallery.variants.PawsenGallery1} tone="main" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
