type Props = {
  label: string;
  dark?: boolean;
};

export const SectionLabel = ({ label, dark = false }: Props) => (
  <p
    data-reveal
    className={`max-w-full font-sans text-[0.88rem] font-semibold sm:text-[0.96rem] lg:text-[1.24rem] ${
      dark ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"
    }`}
  >
    {label}
  </p>
);
