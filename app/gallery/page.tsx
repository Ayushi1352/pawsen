import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.gallery.seo;

export default function GalleryPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.gallery} globalUI={data.common.globalUI} />
      <Gallery data={s.Gallery.variants.PawsenGallery1} tone="main" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
