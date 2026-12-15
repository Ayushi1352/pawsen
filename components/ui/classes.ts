/*
  Sizes from 1024px up use rem scaled against a 1920px canvas (root font-size = min(15.5px, 100vw / 124)),
  so 1024px, 1440px, and 1920px viewports preserve the exact same multi-column desktop layout, proportionally scaled.
  Phones and tablets (< 1024px) use a 16px root font with dedicated responsive stacking.
*/

/** Max-width centered section container matching header gutters across every breakpoint */
export const container = "mx-auto max-w-[124rem] px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** Uniform vertical spacing above and below every section across ALL screens (--section-gap is fixed at 44px) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Anchor offset under the sticky header */
export const scrollMargin = "scroll-mt-20 lg:scroll-mt-[8rem]";

/** Consistent organic corner radius */
export const radius = "rounded-2xl lg:rounded-[1.6rem]";

/** Crisp elevated card on warm porcelain or limestone bands */
export const cardClass = `border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[0_6px_24px_var(--color-shadow-soft)] lg:border-[0.0625rem] ${radius}`;

/** Form labels and inputs */
export const fieldLabel = "mb-2 block font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:mb-[0.7rem] lg:text-[1.12rem]";

export const fieldClass =
  "block w-full min-w-0 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-main)] px-4 py-3 font-sans text-[0.94rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_3px_var(--color-brand-12)] lg:rounded-[0.9rem] lg:border-[0.0625rem] lg:px-[1.5rem] lg:py-[1.05rem] lg:text-[1.16rem]";

export const darkFieldClass =
  "block w-full min-w-0 rounded-xl border border-[var(--color-chalk-14)] bg-[var(--color-chalk-7)] px-4 py-3 font-sans text-[0.94rem] text-[var(--color-chalk)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-chalk-55)] focus:border-[var(--color-brand-light)] lg:rounded-[0.9rem] lg:border-[0.0625rem] lg:px-[1.5rem] lg:py-[1.05rem] lg:text-[1.16rem]";

/** Shared button dimensions */
export const buttonSize = "h-11 gap-2 rounded-full px-6 text-[0.9rem] lg:h-[4.3rem] lg:gap-[0.75rem] lg:px-[2.4rem] lg:text-[1.15rem]";

/** Primary Apothecary Teal pill button */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-brand)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-brand-hover)] disabled:cursor-wait disabled:opacity-80";

/** Coral secondary accent button */
export const coralButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-coral)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-coral-deep)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on dark ink surfaces */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-chalk-30)] font-sans font-semibold text-[var(--color-chalk)] transition-colors duration-200 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)] lg:border-[0.0625rem]";

/** Deep Midnight Ink button on light backgrounds */
export const darkButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-brand)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on light backgrounds */
export const lightOutlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] font-sans font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] lg:border-[0.0625rem]";

/** Subtle arrow slide */
export const buttonArrow = "shrink-0 transition-transform duration-200 group-hover:translate-x-1";

/** Filter pills */
export const pillClass = (selected: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-5 py-2 font-sans text-[0.86rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.2rem] lg:py-[0.95rem] lg:text-[1.12rem] ${
    selected
      ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]"
      : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
  }`;

export const pillRow = "-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:gap-[1rem] [&::-webkit-scrollbar]:hidden";

/** Alternating band background */
export const toneClass = (tone: "main" | "tint" | "dark" = "main") =>
  tone === "tint" ? "bg-[var(--color-bg-tint)]" : tone === "dark" ? "bg-[var(--color-ink)]" : "bg-[var(--color-bg-main)]";
