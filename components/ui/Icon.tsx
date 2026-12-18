import type { IconType } from "react-icons";
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiArrowsOutCardinal,
  PiArrowsOutSimpleBold,
  PiBathtub,
  PiBone,
  PiBookOpenText,
  PiCaretRightBold,
  PiCheckBold,
  PiCheckCircle,
  PiCheckCircleFill,
  PiClock,
  PiCompass,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiFileText,
  PiFirstAid,
  PiHeart,
  PiHouseLine,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiListBold,
  PiMapPin,
  PiPawPrint,
  PiPhoneCall,
  PiPlusBold,
  PiQuotesFill,
  PiRabbit,
  PiShieldCheck,
  PiStarFill,
  PiStethoscope,
  PiXBold,
  PiYoutubeLogo,
} from "react-icons/pi";

type Props = {
  name: string;
  className?: string;
};

const icons: Record<string, IconType> = {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiArrowsOutCardinal,
  PiArrowsOutSimpleBold,
  PiBathtub,
  PiBone,
  PiBookOpenText,
  PiCaretRightBold,
  PiCheckBold,
  PiCheckCircle,
  PiCheckCircleFill,
  PiClock,
  PiCompass,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiFileText,
  PiFirstAid,
  PiHeart,
  PiHouseLine,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiListBold,
  PiMapPin,
  PiPawPrint,
  PiPhoneCall,
  PiPlusBold,
  PiQuotesFill,
  PiRabbit,
  PiShieldCheck,
  PiStarFill,
  PiStethoscope,
  PiXBold,
  PiYoutubeLogo,
};

export const Icon = ({ name, className }: Props) => {
  const Component = icons[name] ?? PiPawPrint;
  return <Component className={className} aria-hidden="true" />;
};
