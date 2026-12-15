import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CaseDetail } from "@/components/sections/CaseDetail";
import { Cases } from "@/components/sections/Cases";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
const casesData = data.categories.PetAnimalCare.sections.Cases.variants.PawsenCases1;

export function generateStaticParams() {
  return casesData.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = casesData.items.find((i) => i.slug === slug);
  return {
    title: item ? item.title : data.common.breadcrumbs.caseDetail.seo.title,
    description: item ? item.summary : data.common.breadcrumbs.caseDetail.seo.description,
  };
}

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = casesData.items.find((i) => i.slug === slug);
  if (!item) notFound();

  const breadcrumb = {
    ...data.common.breadcrumbs.caseDetail,
    title: item.title,
    paths: [
      { id: "home", label: "Home", url: "/" },
      { id: "cases", label: "Cases", url: "/cases" },
      { id: "current", label: item.patientName },
    ],
  };

  return (
    <main className="flex-1">
      <Breadcrumb data={breadcrumb} globalUI={data.common.globalUI} />
      <CaseDetail item={item} />
      <Cases data={casesData} tone="tint" limit={3} viewAllUrl="/cases" viewAllText="All Patient Cases" />
      <Cta data={data.categories.PetAnimalCare.sections.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
