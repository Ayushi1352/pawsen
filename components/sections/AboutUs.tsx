import Image from "next/image";
import Link from "next/link";
import type { AboutUsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, scrollMargin, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: AboutUsData;
  tone?: "main" | "tint";
  showButton?: boolean;
};

export const AboutUs = ({ data, tone = "tint", showButton = true }: Props) => {
  if (!data) return null;
  const frameBorder = tone === "tint" ? "border-[var(--color-bg-tint)]" : "border-[var(--color-bg-main)]";

  return (
    <section id={data.id} className={`${toneClass(tone)} ${sectionSpace} ${scrollMargin}`}>
      <div className={`${container} grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-[4.8rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-[2.2rem] lg:gap-[1.6rem]">
            {data.features.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={index * 70}
                className="flex min-w-0 gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 lg:rounded-[1.1rem] lg:border-[0.0625rem] lg:p-[1.4rem]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[3.6rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.8rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.35rem]">{item.title}</span>
                  <span className="mt-0.5 block font-sans text-[0.84rem] leading-[1.55] text-[var(--color-text-soft)] lg:text-[1.04rem] lg:leading-[1.55rem]">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[var(--color-border-strong)] pt-5 lg:mt-[2.2rem] lg:gap-x-[3rem] lg:pt-[1.8rem]">
            {showButton && (
              <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
                {data.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
              </Link>
            )}
            <div className="flex items-center gap-3 lg:gap-[1.1rem]">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--color-ink)] font-display text-[0.9rem] font-bold text-[var(--color-brand-light)] lg:size-[4.2rem] lg:text-[1.3rem]">
                {data.founder.initials}
              </span>
              <div>
                <p className="font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.35rem]">{data.founder.name}</p>
                <p className="font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.02rem]">{data.founder.role}</p>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-[36rem] pb-8 pl-6 sm:pl-10 lg:max-w-none lg:pb-[4.2rem] lg:pl-[5rem]">
          <div className={`relative aspect-[4/3] overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
          </div>
          <div className={`absolute bottom-0 left-0 aspect-[3/4] w-[36%] overflow-hidden border-[5px] shadow-[0_12px_28px_var(--color-shadow)] lg:border-[0.6rem] ${frameBorder} ${radius}`}>
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 18vw, 34vw" className="object-cover" />
          </div>
          <div className="absolute right-3 top-3 rounded-2xl bg-[var(--color-coral)] px-4 py-3 text-[var(--color-white)] shadow-[0_10px_24px_var(--color-shadow)] lg:right-[1.8rem] lg:top-[1.8rem] lg:rounded-[1.2rem] lg:px-[1.8rem] lg:py-[1.2rem]">
            <span className="block font-display text-[1.6rem] font-bold leading-none lg:text-[2.8rem]">{data.badge.value}</span>
            <span className="mt-1 block font-sans text-[0.7rem] font-semibold uppercase tracking-[0.1em] opacity-90 lg:text-[0.92rem]">
              {data.badge.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
