import Image from "next/image";
import Link from "next/link";
import type { BlogPost, BlogsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  post: BlogPost;
  data: BlogsData;
};

export const BlogDetail = ({ post, data }: Props) => (
  <article className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
    <div className={`${container} grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-[4rem]`}>
      <div className="min-w-0">
        <div className={`relative aspect-[16/10] w-full overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 58vw, 94vw" className="object-cover" />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 font-sans text-[0.92rem] font-semibold text-[var(--color-text-muted)] lg:mt-[1.8rem] lg:text-[1.15rem]">
          <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span className="text-[var(--color-ink)]">
            {post.author} ({post.authorRole})
          </span>
        </div>

        <h2 className="mt-4 font-display text-[clamp(1.4rem,4.9vw,1.7rem)] font-semibold leading-tight text-[var(--color-ink)] sm:text-[2.05rem] lg:mt-[1.4rem] lg:text-[3.15rem]">
          {post.title}
        </h2>

        <div className="mt-4 space-y-4 font-sans text-[0.94rem] leading-[1.7] text-[var(--color-text-soft)] sm:text-[1rem] lg:mt-[1.8rem] lg:text-[1.3rem] lg:leading-[2.08rem]">
          {post.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>

      <aside className={`${cardClass} p-5 sm:p-6 lg:sticky lg:top-[8rem] lg:p-[2.4rem]`}>
        <h3 className="font-display text-[1.18rem] font-semibold text-[var(--color-ink)] sm:text-[1.32rem] lg:text-[1.95rem]">{data.takeawaysTitle}</h3>
        <ul className="mt-4 space-y-3 lg:mt-[1.4rem]">
          {post.takeaways.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5 font-sans text-[0.9rem] leading-snug text-[var(--color-text)] sm:text-[0.96rem] lg:text-[1.2rem]">
              <Icon name="PiCheckCircleFill" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.4rem]" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
        <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 w-full lg:mt-[2rem]`}>
          {data.buttonText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
        </Link>
      </aside>
    </div>
  </article>
);
