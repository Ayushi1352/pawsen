import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.testimonials.seo;

export default function TestimonialsPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.testimonials} globalUI={data.common.globalUI} />
      <Testimonials data={s.Testimonials.variants.PawsenTestimonials1} tone="main" />
      <Stats data={s.Stats.variants.PawsenStats1} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
