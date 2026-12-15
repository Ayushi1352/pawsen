import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, cardClass } from "@/components/ui/classes";

type Props = {
  post: BlogPost;
  readMoreLabel: string;
  featured?: boolean;
};

export const BlogCard = ({ post, readMoreLabel, featured = false }: Props) => (
  <article
    className={`${cardClass} group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
      featured ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""
    }`}
  >
    <div className={`relative overflow-hidden bg-[var(--color-bg-tint)] ${featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]" : "aspect-[16/10]"}`}>
      <Image
        src={post.image}
        alt={post.imageAlt}
        fill
        sizes={featured ? "(min-width: 1024px) 45vw, 94vw" : "(min-width: 1024px) 28vw, 92vw"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div className="flex flex-1 flex-col justify-center p-5 lg:p-[2.2rem]">
      <div className="flex flex-wrap items-center gap-2 font-sans text-[0.76rem] font-semibold text-[var(--color-text-muted)] lg:gap-[0.8rem] lg:text-[0.98rem]">
        <span className="rounded-full bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-bold uppercase tracking-[0.08em] text-[var(--color-brand)] lg:px-[1rem] lg:py-[0.3rem]">
          {post.category}
        </span>
        <span>{post.date}</span>
        <span>•</span>
        <span>{post.readTime}</span>
      </div>

      <h3 className={`mt-2.5 font-display font-semibold leading-snug text-[var(--color-ink)] lg:mt-[1rem] ${featured ? "text-[1.45rem] lg:text-[2.25rem]" : "text-[1.2rem] lg:text-[1.65rem]"}`}>
        {post.title}
      </h3>
      <p className="mt-2 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.12rem] lg:leading-[1.78rem]">
        {post.excerpt}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 lg:mt-[1.6rem] lg:pt-[1.2rem]">
        <span className="font-sans text-[0.82rem] font-semibold text-[var(--color-ink)] lg:text-[1.02rem]">{post.author}</span>
        <Link
          href={post.url}
          className="inline-flex items-center gap-1.5 font-sans text-[0.86rem] font-bold text-[var(--color-brand)] transition-colors hover:text-[var(--color-ink)] lg:gap-[0.5rem] lg:text-[1.08rem]"
        >
          {readMoreLabel}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.15rem]`} />
        </Link>
      </div>
    </div>
  </article>
);
