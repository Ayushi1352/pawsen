"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = {
  children: ReactNode;
  label?: string;
};

export const ScrollToTop = ({ children, label = "Back to top" }: Props) => {
  const [round, setRound] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || url.hash) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      setRound((value) => value + 1);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Fragment key={round}>{children}</Fragment>
      <button
        type="button"
        aria-label={label}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-30 grid size-11 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] shadow-[0_8px_24px_var(--color-shadow)] transition-all duration-300 hover:bg-[var(--color-ink)] lg:bottom-[2.4rem] lg:right-[2.4rem] lg:size-[4.2rem] ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon name="PiArrowUpRightBold" className="-rotate-45 size-5 lg:size-[1.7rem]" />
      </button>
    </>
  );
};
