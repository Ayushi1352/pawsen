import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
const services = data.categories.PetAnimalCare.sections.Services.variants.PawsenServices1;

export function generateStaticParams() {
  return services.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.items.find((i) => i.slug === slug);
  return {
    title: service ? service.title : data.common.breadcrumbs.serviceDetail.seo.title,
    description: service ? service.summary : data.common.breadcrumbs.serviceDetail.seo.description,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.items.find((i) => i.slug === slug);
  if (!service) notFound();

  const breadcrumb = {
    ...data.common.breadcrumbs.serviceDetail,
    title: service.title,
    paths: [
      { id: "home", label: "Home", url: "/" },
      { id: "services", label: "Services", url: "/services" },
      { id: "current", label: service.title },
    ],
  };

  return (
    <main className="flex-1">
      <Breadcrumb data={breadcrumb} globalUI={data.common.globalUI} />
      <ServiceOverview service={service} bookText={services.bookText} />
      <RelatedServices items={services.items} currentSlug={slug} detailsText={services.detailsText} tone="tint" />
      <Cta data={data.categories.PetAnimalCare.sections.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
