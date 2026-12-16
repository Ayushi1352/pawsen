import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export const SectionHeading = ({ label, title, titleHighlight, text, align = "left", dark = false, className = "" }: Props) => {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-[44rem] text-center lg:max-w-[66rem]" : "max-w-[42rem] lg:max-w-[60rem]"} ${className}`}>
      <SectionLabel label={label} dark={dark} />
      <h2
        data-reveal
        className={`mt-2.5 text-balance font-display text-[clamp(1.45rem,5.1vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[2.15rem] lg:mt-[1rem] lg:text-[3.9rem] lg:leading-[1.1] ${
          dark ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"
        }`}
      >
        {title}{" "}
        <span className={dark ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"}>{titleHighlight}</span>
      </h2>
      {text && (
        <p
          data-reveal
          className={`mt-3 font-sans text-[0.9rem] leading-[1.6] sm:text-[1rem] lg:mt-[1.2rem] lg:text-[1.38rem] lg:leading-[2.1rem] ${
            dark ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
};
