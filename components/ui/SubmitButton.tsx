import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  text: string;
  loadingText?: string;
  loading: boolean;
  full?: boolean;
};

export const SubmitButton = ({ text, loadingText = "Sending...", loading, full = true }: Props) => (
  <button
    type="submit"
    disabled={loading}
    className={`${buttonClass} ${buttonSize} ${full ? "w-full" : ""} max-w-full whitespace-normal px-4 text-center text-[0.9rem] sm:whitespace-nowrap sm:px-6 sm:text-[0.98rem]`}
  >
    {loading ? loadingText : text}
    <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
  </button>
);
