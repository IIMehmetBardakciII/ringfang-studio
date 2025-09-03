import Image from "next/image";
import Link from "next/link";

type CtaAnimationProps = {
  text: string;
  textClass?: string;
  iconImageUrl: string;
  iconImageAlt: string;
  iconWidth: number;
  iconHeight: number;
  additionalClass:string;
  hoverColor?: "primary" | "accent"; // renk seçici
};
const CtaAnimation = ({
  text,
  textClass,
  iconImageUrl,
  iconImageAlt,
  iconWidth,
  iconHeight,
  additionalClass,
  hoverColor="accent"
}: CtaAnimationProps) => {
  return (
    <Link href={"#"} className={`flex items-center  h-fit w-full relative  overflow-hidden  group cursor-pointer
    ${additionalClass}
    `}>
      <div className={`hoverAnimationWithIcon ${textClass} hover-${hoverColor}`}>
        <span className="inline-block w-fit h-fit">{text}</span>
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </div>
      <div className="hoverAnimationWithIconImage">
        <Image
          src={iconImageUrl}
          alt={iconImageAlt}
          width={iconWidth}
          height={iconHeight}
        />
        <Image
          src={iconImageUrl}
          alt={iconImageAlt}
          width={iconWidth}
          height={iconHeight}
        />
        <Image
          src={iconImageUrl}
          alt={iconImageAlt}
          width={iconWidth}
          height={iconHeight}
        />
        <Image
          src={iconImageUrl}
          alt={iconImageAlt}
          width={iconWidth}
          height={iconHeight}
        />
        <Image
          src={iconImageUrl}
          alt={iconImageAlt}
          width={iconWidth}
          height={iconHeight}
        />
      </div>
    </Link>
  );
};

export default CtaAnimation;
