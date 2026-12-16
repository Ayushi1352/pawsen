import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every article: every card links to /blog/blog-details, the only slug.
export const metadata: Metadata = { ...(rawData as PawsenTemplateData).common.blogDetailBreadcrumb.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as PawsenTemplateData).categories.PetAnimalCare.sections.Blogs.variants.PawsenBlogs1.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogDetailsPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: PawsenTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalCare?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const blogsData = sectionData.Blogs.variants.PawsenBlogs1;
  const post = blogsData.items[0];
  if (!post) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogDetailBreadcrumb} globalUI={commonData.globalUI} />
      <BlogDetail post={post} data={blogsData} />
      <Blogs data={blogsData} tone="tint" />
      <Cta data={sectionData.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
