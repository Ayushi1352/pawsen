import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData, LinkItem } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  fallback: ["Georgia", "serif"],
  variable: "--font-fraunces",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  fallback: ["Arial", "sans-serif"],
  variable: "--font-jakarta",
});

const templateData = rawData as PawsenTemplateData;
const sectionData = templateData.categories.PetAnimalCare.sections;
const commonData = templateData.common;
const headerData = sectionData.Header.variants.PawsenHeader1;
const footerLinks: LinkItem[] = [...headerData.navLinks, ...commonData.Footer.extraLinks];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: commonData.metadata.title,
    template: `%s | ${commonData.metadata.siteName}`,
  },
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${jakarta.variable} h-full text-[16px] lg:text-[length:min(15.5px,calc(100vw/124))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,label[for],[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms] motion-reduce:[&_*]:![animation-play-state:paused]`}
    >
      <body className="min-h-full bg-[var(--color-bg-backdrop)] font-sans text-[var(--color-text)] selection:bg-[var(--color-brand)] selection:text-[var(--color-white)]">
        {/*
          Uniform --section-gap (44px) across all screen widths (mobile, tablet, 1024px, 1440px, and ultrawide)
          ensures identical vertical rhythm between every section on every page.
        */}
        <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--color-bg-main)] [--section-gap:44px]">
          <Header data={headerData} company={commonData.company} />
          <ScrollToTop label={commonData.globalUI.scrollToTopLabel}>
            {children}
            <ScrollReveal />
          </ScrollToTop>
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
