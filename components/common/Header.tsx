"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/classes";
import { isCurrent } from "@/components/ui/links";

type Props = {
  data?: HeaderData;
  company: CompanyData;
};

const barPadding = "px-4 sm:px-6 md:px-10 lg:px-[max(6rem,calc((100%-112rem)/2))]";

export const Header = ({ data, company }: Props) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`hidden overflow-hidden border-b-[0.0625rem] border-[var(--color-ink-line)] bg-[var(--color-ink)] transition-[max-height,opacity] duration-300 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-[3.2rem] opacity-100"
        }`}
      >
        <div className={`flex h-[3.2rem] items-center gap-[2.8rem] font-sans text-[1.12rem] text-[var(--color-chalk-75)] ${barPadding}`}>
          {data.topBar.items.map((item) => {
            const content = (
              <>
                <Icon name={item.icon} className="size-[1.3rem] text-[var(--color-brand-light)]" />
                {item.text}
              </>
            );
            return item.url ? (
              <a key={item.id} href={item.url} className="flex items-center gap-[0.6rem] transition-colors hover:text-[var(--color-brand-light)]">
                {content}
              </a>
            ) : (
              <span key={item.id} className="flex items-center gap-[0.6rem]">
                {content}
              </span>
            );
          })}
          <Link
            href={data.topBar.urgentUrl}
            className="ml-auto flex items-center gap-[0.65rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]"
          >
            <span aria-hidden="true" className="size-[0.55rem] rounded-full bg-[var(--color-brand-light)]" />
            <Icon name={data.topBar.urgentIcon} className="size-[1.3rem] text-[var(--color-brand-light)]" />
            {data.topBar.urgentText}
          </Link>
        </div>
      </div>

      <div
        className={`flex items-center gap-4 border-b border-[var(--color-border)] bg-[var(--color-glass)] backdrop-blur-md transition-[height,box-shadow] duration-300 lg:gap-[2.4rem] lg:border-b-[0.0625rem] ${barPadding} ${
          scrolled ? "h-16 shadow-[0_6px_24px_var(--color-shadow-soft)] lg:h-[5.4rem]" : "h-[4.25rem] lg:h-[6rem]"
        }`}
      >
        <Link href={data.logoUrl} onClick={close} aria-label={data.homeLabel} className="shrink-0 transition-opacity hover:opacity-85">
          <Logo company={company} tone="dark" className="text-[1.05rem] lg:text-[1.55rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-[0.2rem]">
            {data.navLinks.map((link) => {
              const current = isCurrent(link.url, pathname);
              return (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    aria-current={current && link.url === pathname ? "page" : undefined}
                    className={`group relative flex items-center whitespace-nowrap px-[0.95rem] py-[0.9rem] font-sans text-[1.26rem] font-semibold leading-none transition-colors duration-200 ${
                      current ? "text-[var(--color-brand)]" : "text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[0.25rem] left-[0.95rem] right-[0.95rem] h-[0.16rem] rounded-full transition-transform duration-200 ${
                        current ? "scale-x-100 bg-[var(--color-coral)]" : "scale-x-0 bg-[var(--color-brand)] group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Link
            href={data.buttonUrl}
            aria-current={pathname === data.buttonUrl ? "page" : undefined}
            className={`${buttonClass} h-10 gap-2 rounded-full px-5 text-[0.94rem] max-sm:hidden lg:h-[4rem] lg:gap-[0.65rem] lg:px-[2rem] lg:text-[1.22rem]`}
          >
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.25rem]`} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={data.openMenuLabel}
            className="grid size-10 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:hidden"
          >
            <Icon name="PiListBold" className="size-5" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 bg-[var(--color-overlay)] transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`fixed inset-y-0 right-0 flex w-[min(23rem,90vw)] flex-col bg-[var(--color-ink)] transition-[transform,visibility] duration-300 ease-out lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[4.25rem] shrink-0 items-center justify-between gap-3 border-b border-[var(--color-ink-line)] px-5">
          <Logo company={company} tone="light" className="min-w-0 text-[1rem]" />
          <button
            type="button"
            onClick={close}
            aria-label={data.closeMenuLabel}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand-light)] hover:text-[var(--color-brand-light)]"
          >
            <Icon name="PiXBold" className="size-5" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
          {data.navLinks.map((link) => (
            <li key={link.id} className="border-b border-[var(--color-ink-line)]">
              <Link
                href={link.url}
                onClick={close}
                aria-current={pathname === link.url ? "page" : undefined}
                className={`group flex items-center gap-3 py-3 font-display text-[1.22rem] font-semibold transition-colors ${
                  isCurrent(link.url, pathname) ? "text-[var(--color-brand-light)]" : "text-[var(--color-chalk)] hover:text-[var(--color-brand-light)]"
                }`}
              >
                {link.label}
                <Icon name="PiArrowUpRightBold" className="ml-auto size-4 text-[var(--color-brand-light)] transition-transform group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="shrink-0 space-y-3 border-t border-[var(--color-ink-line)] p-5">
          <Link href={data.buttonUrl} onClick={close} className={`${buttonClass} h-11 w-full gap-2 rounded-full text-[0.94rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4`} />
          </Link>
          <Link
            href={data.topBar.urgentUrl}
            onClick={close}
            className="flex items-center justify-center gap-2 font-sans text-[0.88rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]"
          >
            <Icon name={data.topBar.urgentIcon} className="size-4 text-[var(--color-brand-light)]" />
            {data.topBar.urgentText}
          </Link>
        </div>
      </nav>
    </header>
  );
};
