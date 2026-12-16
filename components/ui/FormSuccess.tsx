import { Icon } from "@/components/ui/Icon";
import { buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  title: string;
  text: string;
  buttonText: string;
  onReset: () => void;
};

export const FormSuccess = ({ title, text, buttonText, onReset }: Props) => (
  <div className="rounded-2xl border border-[var(--color-ok)] bg-[var(--color-ok-soft)] p-6 text-center lg:rounded-[1.6rem] lg:p-[3.2rem]">
    <span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--color-ok)] text-[var(--color-white)] lg:size-[5.2rem]">
      <Icon name="PiCheckCircleFill" className="size-8 lg:size-[2.8rem]" />
    </span>
    <h3 className="mt-4 font-display text-[1.55rem] font-semibold text-[var(--color-ink)] lg:mt-[1.6rem] lg:text-[2.45rem]">{title}</h3>
    <p className="mx-auto mt-2 max-w-[34rem] font-sans text-[1.04rem] leading-relaxed text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:max-w-[46rem] lg:text-[1.3rem]">
      {text}
    </p>
    <button type="button" onClick={onReset} className={`${buttonClass} ${buttonSize} mt-5 lg:mt-[2rem]`}>
      {buttonText}
    </button>
  </div>
);
