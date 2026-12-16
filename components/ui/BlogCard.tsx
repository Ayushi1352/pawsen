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
  <article className={`${cardClass} group h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1`}>
    <Link
      href={post.url}
      className={`flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""}`}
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
        <div className="flex flex-wrap items-center gap-2 font-sans text-[0.84rem] font-semibold text-[var(--color-text-muted)] lg:gap-[0.8rem] lg:text-[1.08rem]">
          <span className="rounded-full bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-bold uppercase tracking-[0.08em] text-[var(--color-brand)] lg:px-[1rem] lg:py-[0.3rem]">
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h3 className={`mt-2.5 font-display font-semibold leading-snug text-[var(--color-ink)] transition-colors duration-200 group-hover:text-[var(--color-brand)] lg:mt-[1rem] ${featured ? "text-[1.24rem] sm:text-[1.45rem] lg:text-[2.5rem]" : "text-[1.15rem] sm:text-[1.28rem] lg:text-[1.85rem]"}`}>
          {post.title}
        </h3>
        <p className="mt-2 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:mt-[0.8rem] lg:text-[1.24rem] lg:leading-[1.92rem]">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 lg:mt-[1.6rem] lg:pt-[1.2rem]">
          <span className="min-w-0 font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] sm:text-[0.9rem] lg:text-[1.14rem]">{post.author}</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-sans text-[0.88rem] font-bold text-[var(--color-brand)] transition-colors group-hover:text-[var(--color-ink)] sm:text-[0.94rem] lg:gap-[0.5rem] lg:text-[1.2rem]">
            {readMoreLabel}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.15rem]`} />
          </span>
        </div>
      </div>
    </Link>
  </article>
);
