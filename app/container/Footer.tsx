import Link from "next/link";
import LinkTextAnimation from "../components/LinkTextAnimation";

const Footer = () => {
  return (
    <footer className="mt-desktop mb-desktop flex w-full justify-between   max-sm:flex-col-reverse max-sm:gap-8">
      <div className="flex flex-col gap-1 w-fit">
        <span className="text-base font-mont font-light text-paragraph">
          Social Media
        </span>
        {["Spotify", "Instagram", "Linkedin", "Tiktok"].map((link, i) => (
          <Link key={i} href={"#"}>
            <LinkTextAnimation text={link} textStyle="footerSocialMedia" />
          </Link>
        ))}
        <p className="text-[24px] font-bebas text-paragraph">
          ©2025 RINGFANG STUDIO
        </p>
      </div>
      <div className="w-2/3 flex justify-between flex-col max-sm:gap-4 max-sm:w-full ">
        <p className="h6Mont text-secondary w-full">
          Where flowing loops meet sharp energy — RingFang Studio transforms
          sound into an unforgettable experience.
        </p>
        <div>
            <span className="text-[24px] font-mont font-light text-paragraph">Menu</span>
            <div className="flex justify-between max-sm:flex-col">
          {["Home", "About", "Work", "Services"].map((navigation, i) => (
            <div key={i} className="flex items-center gap-4">
              <Link href={"#"}>
                <LinkTextAnimation
                  text={navigation}
                  textStyle="footerNavigationLinks"
                />
              </Link>
              {i!==3&&<span className="w-[28px] h-[28px] bg-amber-50 inline-block rounded-full max-[1000px]:hidden"/>}
            </div>
          ))}
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
