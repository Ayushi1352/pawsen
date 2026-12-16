import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.teamBreadcrumb.seo;

export default function TeamPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.teamBreadcrumb} globalUI={data.common.globalUI} />
      <Team data={s.Team.variants.PawsenTeam1} tone="main" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
