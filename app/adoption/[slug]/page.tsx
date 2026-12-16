import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CaseDetail } from "@/components/sections/CaseDetail";
import { Cases } from "@/components/sections/Cases";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every adoption/rescue card: every card links to /adoption/adoption-details.
export const metadata: Metadata = { ...(rawData as PawsenTemplateData).common.caseDetailBreadcrumb.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as PawsenTemplateData).categories.PetAnimalCare.sections.Cases.variants.PawsenCases1.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function AdoptionDetailsPage({ params }: PageProps<"/adoption/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: PawsenTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalCare?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const casesData = sectionData.Cases.variants.PawsenCases1;
  const item = casesData.items[0];
  if (!item) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.caseDetailBreadcrumb} globalUI={commonData.globalUI} />
      <CaseDetail item={item} labels={casesData.detailLabels} />
      <Cases data={casesData} tone="tint" limit={3} viewAllUrl={casesData.backToUrl} viewAllText={casesData.backToText} />
      <Cta data={sectionData.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
