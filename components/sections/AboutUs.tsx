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
      <div className={`${container} grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-x-[4.8rem] lg:gap-y-[2.2rem]`}>
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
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
                  <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] sm:text-[1.14rem] lg:text-[1.52rem]">{item.title}</span>
                  <span className="mt-0.5 block font-sans text-[0.88rem] leading-[1.55] text-[var(--color-text-soft)] sm:text-[0.94rem] lg:text-[1.16rem] lg:leading-[1.72rem]">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          className="order-3 flex flex-col items-center gap-4 border-t border-[var(--color-border-strong)] pt-5 text-center sm:flex-row sm:justify-center sm:gap-x-7 sm:text-left lg:order-none lg:col-start-1 lg:row-start-2 lg:flex-wrap lg:justify-start lg:self-start lg:gap-x-[3rem] lg:pt-[1.8rem]"
        >
          {showButton && (
            <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
            </Link>
          )}
          <div className="flex items-center gap-3 text-left lg:gap-[1.1rem]">
            <span className="grid size-10 place-items-center rounded-full bg-[var(--color-ink)] font-display text-[1rem] font-bold text-[var(--color-brand-light)] lg:size-[4.2rem] lg:text-[1.45rem]">
              {data.founder.initials}
            </span>
            <div>
              <p className="font-display text-[1.12rem] font-semibold text-[var(--color-ink)] lg:text-[1.52rem]">{data.founder.name}</p>
              <p className="font-sans text-[0.88rem] text-[var(--color-text-muted)] lg:text-[1.14rem]">{data.founder.role}</p>
            </div>
          </div>
        </div>

        <div
          data-reveal
          className="order-2 relative mx-auto w-full max-w-[36rem] px-4 pb-8 sm:px-8 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-w-none lg:self-center lg:pb-[4.2rem] lg:pl-[5rem] lg:pr-0"
        >
          <div className={`relative aspect-[4/3] overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
          </div>
          <div className={`absolute bottom-0 left-0 aspect-[3/4] w-[36%] overflow-hidden border-[5px] shadow-[0_12px_28px_var(--color-shadow)] lg:border-[0.6rem] ${frameBorder} ${radius}`}>
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 18vw, 34vw" className="object-cover" />
          </div>
          <div className="absolute right-2.5 top-2.5 rounded-xl bg-[var(--color-coral)] px-2.5 py-2 text-[var(--color-white)] shadow-[0_10px_24px_var(--color-shadow)] sm:right-3 sm:top-3 sm:rounded-2xl sm:px-4 sm:py-3 lg:right-[1.8rem] lg:top-[1.8rem] lg:rounded-[1.2rem] lg:px-[1.8rem] lg:py-[1.2rem]">
            <span className="block font-display text-[1.15rem] font-bold leading-none sm:text-[1.6rem] lg:text-[3.1rem]">{data.badge.value}</span>
            <span className="mt-0.5 block font-sans text-[0.58rem] font-semibold uppercase tracking-[0.06em] opacity-90 sm:mt-1 sm:text-[0.78rem] sm:tracking-[0.1em] lg:text-[1.02rem]">
              {data.badge.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
