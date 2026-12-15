import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";

type Props = {
  text: string;
  loading: boolean;
  full?: boolean;
};

export const SubmitButton = ({ text, loading, full = true }: Props) => (
  <button type="submit" disabled={loading} className={`${buttonClass} ${buttonSize} ${full ? "w-full" : ""}`}>
    {loading ? "Sending..." : text}
    <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
  </button>
);
