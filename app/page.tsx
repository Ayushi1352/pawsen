import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Plans } from "@/components/sections/Plans";
import { Cases } from "@/components/sections/Cases";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";

export default function HomePage() {
  const root = rawData as PawsenTemplateData;
  const data = root.categories.PetAnimalCare.sections;

  return (
    <main className="flex-1">
      <HeroSection data={data.Hero.variants.PawsenHero1} />
      <AboutUs data={data.AboutUs.variants.PawsenAboutUs1} tone="tint" />
      <Stats data={data.Stats.variants.PawsenStats1} />
      <Services
        data={data.Services.variants.PawsenServices1}
        tone="main"
        limit={3}
        viewAllUrl={data.Services.variants.PawsenServices1.viewAllUrl}
        viewAllText={data.Services.variants.PawsenServices1.viewAllText}
      />
      <BeforeAfter data={data.BeforeAfter.variants.PawsenBeforeAfter1} tone="tint" />
      <Plans data={data.Plans.variants.PawsenPlans1} tone="main" />
      <Cases
        data={data.Cases.variants.PawsenCases1}
        tone="tint"
        limit={3}
        viewAllUrl={data.Cases.variants.PawsenCases1.viewAllUrl}
        viewAllText={data.Cases.variants.PawsenCases1.viewAllText}
      />
      <Testimonials data={data.Testimonials.variants.PawsenTestimonials1} tone="main" limit={3} />
      <Blogs data={data.Blogs.variants.PawsenBlogs1} tone="tint" />
      <Cta data={data.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
