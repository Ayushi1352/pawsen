import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every service: every card links to /services/service-details, the only slug.
export const metadata: Metadata = { ...(rawData as PawsenTemplateData).common.serviceDetailBreadcrumb.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as PawsenTemplateData).categories.PetAnimalCare.sections.Services.variants.PawsenServices1.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: PawsenTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalCare?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const servicesData = sectionData.Services.variants.PawsenServices1;
  const service = servicesData.items[0];
  if (!service) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview service={service} data={servicesData} />
      <RelatedServices data={servicesData} currentId={service.id} tone="tint" />
      <Cta data={sectionData.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
