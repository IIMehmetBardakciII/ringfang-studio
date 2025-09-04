"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LinkTextAnimation from "./LinkTextAnimation";
import Button from "./Button";

const HamburgerMenu = () => {
  const [isOpenHamburger, setIsOpenHamburger] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  function clipPathAnimation(tl: gsap.core.Timeline, className: string) {
    const titles = document.querySelectorAll(`.${className}`);

    tl.fromTo(
      titles,
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        yPercent: 50,
        autoAlpha: 0,
      },
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 0%, 0 0%)",
        yPercent: 0,
        autoAlpha: 1,
        stagger: 0.05,
      }
    );
  }
  useGSAP(() => {
    if (!tl.current) {
      tl.current = gsap.timeline({ paused: true });
    }

    tl.current.to(menuRef.current, {
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      duration: 0.5,
      ease: "power2.inOut",
    });
    clipPathAnimation(tl.current, "sectionTitleForHamburger");
    clipPathAnimation(tl.current, "hamburgerSocialMedia");
    // clip-path: polygon(0% 0%, 100% 0, 100% 0%, 0% 0%);
    tl.current.fromTo(
      ".ctaContainer",
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        yPercent: 50,
        autoAlpha: 0,
      },
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 0%, 0 0%)",
        yPercent: 0,
        autoAlpha: 1,
      }
    );
  }, []);

  useEffect(() => {
    if (isOpenHamburger) {
      tl.current?.play();
    } else {
      tl.current?.reverse();
    }
  }, [isOpenHamburger]);
  return (
    <div>
      {/* Icon */}
      <Image
        src={"/images/hamburger.svg"}
        alt="hamburgerIcon"
        width={40}
        height={40}
        className="cursor-pointer hover:opacity-90 transition-colors duration-300 ease-in-out"
        onClick={() => setIsOpenHamburger(true)}
      />
      {/* Menü */}
      <div ref={menuRef} className="menuOverlay">
        <div className="max-w-[1440px] px-5 mx-auto relative pt-5 ">
          <div className="w-full  flex justify-end">
            <div className="w-[473px] h-[110px] max-l:scale-75 relative">
              <Image src={"/images/LogoBlack.svg"} alt="BlackLogo" fill />
            </div>
            <Image
              src={"/images/close.svg"}
              alt="hamburgerIcon"
              width={32}
              height={32}
              className="cursor-pointer hover:opacity-90 transition-colors duration-300 ease-in-out"
              onClick={() => setIsOpenHamburger(false)}
            />
          </div>
          <div className="flex justify-between max-sm:flex-col max-sm:gap-4  ">
            <div className="flex flex-col w-fit ">
              {["About", "Work", "Services", "Contact"].map(
                (link: string, index: number) => {
                  return (
                    <Link key={index} href={`#${link}`}>
                      <LinkTextAnimation
                        text={link}
                        textStyle="sectionTitleForHamburger"
                      />
                    </Link>
                  );
                }
              )}
            </div>
            <div className="flex flex-col sm:mt-20  sm:pr-20 gap-[56px] max-sm:gap-4 ctaContainer">
              <p className="h6Mont text-primary max-w-[274px]">
                Do you want to bite the music ?
              </p>
              <Button text="Let's Do it" />
            </div>
          </div>

          <div>
            <p className="text-primary text-base font-light mt-8 ">
              Social Media
            </p>
            <div className="text-primary flex gap-8 max-sm:flex-col max-sm:gap-0 ">
              {["Spotify", "Instagram", "Linkedin", "Tiktok"].map(
                (link: string, index: number) => {
                  return (
                    <Link key={index} href={`#${link}`}>
                      <LinkTextAnimation
                        text={link}
                        textStyle="hamburgerSocialMedia"
                      />
                    </Link>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
