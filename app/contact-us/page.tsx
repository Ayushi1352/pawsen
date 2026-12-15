import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { ServiceAreas } from "@/components/sections/ServiceAreas";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.contact.seo;

export default function ContactUsPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.contact} globalUI={data.common.globalUI} />
      <Contact data={s.Contact.variants.PawsenContact1} company={data.common.company} tone="main" />
      <ServiceAreas data={s.ServiceAreas.variants.PawsenServiceAreas1} tone="tint" />
    </main>
  );
}
