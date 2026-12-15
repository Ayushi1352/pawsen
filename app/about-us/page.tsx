import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Stats } from "@/components/sections/Stats";
import { Timeline } from "@/components/sections/Timeline";
import { Values } from "@/components/sections/Values";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.about.seo;

export default function AboutUsPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.about} globalUI={data.common.globalUI} />
      <AboutUs data={s.AboutUs.variants.PawsenAboutUs1} tone="main" showButton={false} />
      <Stats data={s.Stats.variants.PawsenStats1} />
      <Timeline data={s.Timeline.variants.PawsenTimeline1} tone="tint" />
      <Values data={s.Values.variants.PawsenValues1} tone="main" />
      <Team data={s.Team.variants.PawsenTeam1} tone="tint" />
      <Cta data={s.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
