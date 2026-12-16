import Link from "next/link";
import type { BlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BlogsData;
  tone?: "main" | "tint";
};

export const Blogs = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;
  const [featured, ...rest] = data.items.slice(0, 3);
  const viewAllButton = (
    <Link href={data.viewAllUrl} className={`${lightOutlineButtonClass} ${buttonSize} shrink-0`}>
      {data.viewAllText}
      <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.25rem]`} />
    </Link>
  );

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div className="hidden lg:block lg:self-end">{viewAllButton}</div>
        </div>

        <div className="mt-7 grid gap-5 lg:mt-[2.8rem] lg:gap-[2rem]">
          {featured && <BlogCard post={featured} readMoreLabel={data.readMoreLabel} featured />}
          {rest.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2 lg:gap-[2rem]">
              {rest.map((post) => (
                <li key={post.id} className="min-w-0">
                  <BlogCard post={post} readMoreLabel={data.readMoreLabel} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 flex justify-center lg:hidden">{viewAllButton}</div>
      </div>
    </section>
  );
};
