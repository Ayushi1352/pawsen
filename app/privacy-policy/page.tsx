import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.privacyBreadcrumb.seo;

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.privacyBreadcrumb} globalUI={data.common.globalUI} />
      <LegalContent data={data.categories.PetAnimalCare.sections.LegalContent.variants.PawsenPrivacy1} />
    </main>
  );
}
