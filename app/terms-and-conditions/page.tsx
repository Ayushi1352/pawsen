import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.termsBreadcrumb.seo;

export default function TermsAndConditionsPage() {
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.termsBreadcrumb} globalUI={data.common.globalUI} />
      <LegalContent data={data.categories.PetAnimalCare.sections.LegalContent.variants.PawsenTerms1} />
    </main>
  );
}
