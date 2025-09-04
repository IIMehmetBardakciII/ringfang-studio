import Image from "next/image";
import HeaderAnimation from "./HeaderAnimation";

type SectionTitleProps = {
  text: string;
  icon: string;
  subTitle:string;
};
const SectionTitle = ({ text, icon,subTitle }: SectionTitleProps) => {
  return (
    <div className="w-[540px] max-l:w-[429px] max-sm:w-full  max-sm:flex max-sm:items-center max-sm:flex-col sm:h-[240px] h-[130px] relative ">
      <div className="w-[287px] sectionTitle h-[1em]">
        <HeaderAnimation text={text} />
      </div>
      <div className="absolute -top-20 max-lg:right-10 right-0 max-sm:hidden">
        <div className="relative w-[156.55px] h-[140.13px] max-l:w-[73.9px] max-l:h-[68.96px] ">
          <Image
            src={icon}
            alt={icon}
            fill
            
          />
        </div>
      </div>

      <p className="sectionSubTitle max-l:w-1/2 max-sm:w-full max-sm:text-center">{subTitle}</p>
    </div>
  );
};

export default SectionTitle;
