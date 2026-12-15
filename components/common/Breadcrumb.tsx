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
      <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgba(20,18,16,0.92)_0%,rgba(20,18,16,0.75)_52%,rgba(196,81,59,0.42)_100%)]"
      />
      <div className={`${container} relative flex flex-col justify-end pb-8 pt-24 sm:pb-9 sm:pt-28 lg:pb-[3.6rem] lg:pt-[12rem]`}>
        <h1 className="max-w-[44rem] break-words font-display text-[1.95rem] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--color-white)] sm:text-[2.45rem] lg:max-w-[78rem] lg:text-[4.2rem]">
          {data.title}
        </h1>
        <nav aria-label={globalUI.breadcrumbLabel} className="mt-3 lg:mt-[1.4rem]">
          <ol className="flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[0.84rem] font-semibold sm:gap-x-3 lg:gap-x-[1rem] lg:text-[1.12rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex items-center gap-2 sm:gap-3 lg:gap-[1rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-chalk-55)] lg:size-[1.15rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-chalk-75)] transition-colors hover:text-[var(--color-white)]">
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
