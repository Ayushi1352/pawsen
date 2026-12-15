import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Sitemap } from "@/components/sections/Sitemap";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.sitemap.seo;

export default function SitemapPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.sitemap} globalUI={data.common.globalUI} />
      <Sitemap data={s.Sitemap.variants.PawsenSitemap1} />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
