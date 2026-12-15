import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SpecialtyOverview } from "@/components/sections/SpecialtyOverview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.petBoarding.seo;

export default function PetBoardingPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.petBoarding} globalUI={data.common.globalUI} />
      <SpecialtyOverview data={s.SpecialtyPages.petBoarding} tone="main" reverse />
      <Testimonials data={s.Testimonials.variants.PawsenTestimonials1} tone="tint" limit={3} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
