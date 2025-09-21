import Link from "next/link";
import LinkTextAnimation from "./LinkTextAnimation";
import Image from "next/image";
import SoundIcon from "./SoundIcon";
import CtaAnimation from "./CtaAnimation";
import HamburgerMenu from "./HamburgerMenu";

const Navbar = () => {
  return (
    <nav className="pt-5 flex justify-between w-full items-center">
      <div className="flex gap-4 max-sm:hidden ">
        {["About", "Work", "Services"].map((link: string, index: number) => {
          return (
            <Link key={index} href={`#${link}`}>
              <LinkTextAnimation text={link} textStyle="links" />
            </Link>
          );
        })}
      </div>
      <div className="w-[473px] h-[110px] max-l:w-[359px] max-l:h-[83.49] max-sm:w-[179.5px] max-sm:h-[41.74px]  relative">
        <Image src={"/images/Logo.svg"} alt="Logo" fill priority />
      </div>
      <div className="flex gap-4 items-center justify-center">
        <SoundIcon />
        {/* <div className="flex gap-2 relative cursor-pointer group">
          <p className="links group-hover:text-accent">Contact</p>
          <Image src={"/images/arrowWhite.svg"} width={10} height={10} alt="contactIcon" className="self-start " />
        </div> */}
        <div className="max-l:hidden">
          <CtaAnimation
            iconImageAlt={"arrowIconForContact"}
            iconImageUrl="/images/arrowWhite.svg"
            text="Contact"
            textClass="links"
            iconHeight={16}
            iconWidth={16}
            additionalClass="gap-2 justify-center"
          />
        </div>
        {/* HamburgerMenu */}
        <div className="text-secondary links l:hidden">
          <HamburgerMenu />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
