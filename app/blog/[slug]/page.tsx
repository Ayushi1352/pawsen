import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";

const data = rawData as PawsenTemplateData;
const blogsData = data.categories.PetAnimalCare.sections.Blogs.variants.PawsenBlogs1;

export function generateStaticParams() {
  return blogsData.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogsData.items.find((i) => i.slug === slug);
  return {
    title: post ? post.title : data.common.breadcrumbs.blogDetail.seo.title,
    description: post ? post.excerpt : data.common.breadcrumbs.blogDetail.seo.description,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogsData.items.find((i) => i.slug === slug);
  if (!post) notFound();

  const breadcrumb = {
    ...data.common.breadcrumbs.blogDetail,
    title: post.title,
    paths: [
      { id: "home", label: "Home", url: "/" },
      { id: "blog", label: "Journal", url: "/blog" },
      { id: "current", label: post.category },
    ],
  };

  return (
    <main className="flex-1">
      <Breadcrumb data={breadcrumb} globalUI={data.common.globalUI} />
      <BlogDetail post={post} />
      <Blogs data={blogsData} tone="tint" />
      <Cta data={data.categories.PetAnimalCare.sections.Cta.variants.PawsenCta1} tone="main" />
    </main>
  );
}
