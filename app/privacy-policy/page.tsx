import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.privacy.seo;

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.privacy} globalUI={data.common.globalUI} />
      <LegalContent data={data.categories.PetAnimalCare.sections.Legal.privacy} />
    </main>
  );
}
