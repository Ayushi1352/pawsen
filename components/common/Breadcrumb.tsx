import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
};

export const Breadcrumb = ({ data, globalUI }: Props) => {
  if (!data) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)]">
      <Image
        src={globalUI.breadcrumbImage}
        alt={globalUI.breadcrumbImageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[center_62%]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-deep-18)_0%,var(--color-ink-deep-68)_100%)] lg:bg-[linear-gradient(90deg,var(--color-ink-deep-72)_0%,var(--color-ink-deep-32)_46%,var(--color-ink-deep-06)_100%)]"
      />
      <div className={`${container} relative flex min-h-[19.5rem] flex-col justify-end pb-[var(--section-gap)] pt-32 sm:min-h-[22rem] lg:min-h-[38rem] lg:pt-[15.5rem]`}>
        <h1
          data-reveal
          className="max-w-[44rem] break-words font-display text-[clamp(1.75rem,6.2vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--color-white)] sm:text-[2.7rem] lg:max-w-[82rem] lg:text-[5.5rem] lg:leading-[1.06]"
        >
          {data.title}
        </h1>
        <nav data-reveal aria-label={globalUI.breadcrumbLabel} className="mt-3.5 lg:mt-[1.8rem]">
          <ol className="flex max-w-full flex-nowrap items-center gap-x-1.5 whitespace-nowrap font-sans text-[0.78rem] font-semibold sm:gap-x-3 sm:text-[0.96rem] lg:gap-x-[1.1rem] lg:text-[1.3rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex shrink-0 items-center gap-1.5 sm:gap-3 lg:gap-[1.1rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-2.5 shrink-0 text-[var(--color-chalk-55)] sm:size-3 lg:size-[1.15rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-chalk-75)] transition-colors hover:text-[var(--color-brand-light)]">
                    {path.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[var(--color-brand-light)]">
                    {path.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
};
