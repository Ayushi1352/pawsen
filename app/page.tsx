import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { Plans } from "@/components/sections/Plans";
import { Cases } from "@/components/sections/Cases";
import { Why } from "@/components/sections/Why";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export default function HomePage() {
  const data = (rawData as PawsenTemplateData).categories.PetAnimalCare.sections;

  return (
    <main className="flex-1">
      <HeroSection data={data.Hero.variants.PawsenHero1} />
      <AboutUs data={data.AboutUs.variants.PawsenAboutUs1} tone="tint" />
      <Services data={data.Services.variants.PawsenServices1} tone="main" limit={6} viewAllUrl="/services" viewAllText="All 8 Services" />
      <BeforeAfter data={data.BeforeAfter.variants.PawsenBeforeAfter1} tone="tint" />
      <Stats data={data.Stats.variants.PawsenStats1} />
      <Process data={data.Process.variants.PawsenProcess1} tone="main" />
      <Plans data={data.Plans.variants.PawsenPlans1} tone="tint" />
      <Cases data={data.Cases.variants.PawsenCases1} tone="main" limit={3} viewAllUrl="/cases" viewAllText="All Patient Cases" />
      <Why data={data.Why.variants.PawsenWhy1} tone="tint" />
      <Testimonials data={data.Testimonials.variants.PawsenTestimonials1} tone="main" limit={3} />
      <Blogs data={data.Blogs.variants.PawsenBlogs1} tone="tint" />
      <Faq data={data.Faq.variants.PawsenFaq1} tone="main" limit={5} />
      <Cta data={data.Cta.variants.PawsenCta1} tone="tint" />
    </main>
  );
}
