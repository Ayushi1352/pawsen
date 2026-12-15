import Link from "next/link";
import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/classes";
import { external, pickLinks } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
};

export const Footer = ({ data, company, links }: Props) => {
  const contacts = data.contactIds
    .map((id) => company.contactItems.find((item) => item.id === id))
    .filter((item): item is CompanyData["contactItems"][number] => Boolean(item));

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-ink)] text-[var(--color-chalk-75)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(196,81,59,0.28),transparent_70%)]"
      />
      <div className={container}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-[1.35fr_0.75fr_0.85fr_0.85fr_1.15fr] lg:gap-[3.2rem] lg:py-[4rem]">
          <div className="col-span-2 min-w-0 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label={company.logoAlt} className="inline-block">
              <Logo company={company} tone="light" className="text-[1.1rem] lg:text-[1.6rem]" />
            </Link>
            <p className="mt-3 max-w-[26rem] font-sans text-[0.92rem] leading-[1.65] lg:mt-[1.2rem] lg:max-w-[34rem] lg:text-[1.12rem] lg:leading-[1.85rem]">
              {data.description}
            </p>
            <ul aria-label={data.socialLabel} className="mt-5 flex flex-wrap gap-2.5 lg:mt-[2rem] lg:gap-[0.9rem]">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    aria-label={link.label}
                    {...external(link.url)}
                    className="grid size-9 place-items-center rounded-full border border-[var(--color-chalk-14)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand-light)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[3.8rem] lg:border-[0.0625rem]"
                  >
                    <Icon name={link.icon} className="size-4 lg:size-[1.5rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contents sm:col-span-3 sm:grid sm:grid-cols-3 sm:gap-6 lg:contents">
            {data.linkGroups.map((group) => {
              const items = pickLinks(links, group.linkIds);
              return (
                <div key={group.id} className="min-w-0">
                  <p className="font-display text-[1.05rem] font-semibold text-[var(--color-white)] lg:text-[1.48rem]">{group.title}</p>
                  <ul className="mt-3 space-y-2.5 lg:mt-[1.6rem] lg:space-y-[1rem]">
                    {items.map((link) => (
                      <li key={link.id}>
                        <Link
                          href={link.url}
                          className="group inline-flex items-center gap-1.5 font-sans text-[0.9rem] transition-colors hover:text-[var(--color-brand-light)] lg:gap-[0.6rem] lg:text-[1.12rem]"
                        >
                          <span aria-hidden="true" className="h-px w-0 bg-[var(--color-coral)] transition-[width] duration-200 group-hover:w-2.5 lg:group-hover:w-[1rem]" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="col-span-2 min-w-0 sm:col-span-3 lg:col-span-1">
            <p className="font-display text-[1.05rem] font-semibold text-[var(--color-white)] lg:text-[1.48rem]">{data.contactTitle}</p>
            <ul className="mt-3 space-y-3.5 lg:mt-[1.6rem] lg:space-y-[1.4rem]">
              {contacts.map((item) => {
                const lines = <span className="whitespace-pre-line">{item.lines.join("\n")}</span>;
                return (
                  <li key={item.id} className="flex gap-3 lg:gap-[1.1rem]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--color-ink-line)] text-[var(--color-brand-light)] lg:size-[3.6rem] lg:border-[0.0625rem]">
                      <Icon name={item.icon} className="size-4 lg:size-[1.5rem]" />
                    </span>
                    <span className="min-w-0 font-sans text-[0.88rem] leading-[1.55] lg:text-[1.08rem] lg:leading-[1.65rem]">
                      <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-chalk-55)] lg:text-[0.88rem]">
                        {item.title}
                      </span>
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className="break-words text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]">
                          {lines}
                        </a>
                      ) : (
                        <span className="text-[var(--color-chalk)]">{lines}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--color-ink-line)] py-5 font-sans text-[0.84rem] sm:items-center sm:text-center lg:flex-row lg:justify-between lg:border-t-[0.0625rem] lg:py-[2rem] lg:text-left lg:text-[1.05rem]">
          <p>{data.copyrightText}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-center lg:gap-x-[2.2rem]">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="transition-colors hover:text-[var(--color-brand-light)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
