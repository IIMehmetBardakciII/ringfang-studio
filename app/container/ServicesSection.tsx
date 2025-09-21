'use client'
import Image from "next/image";
import SectionTitle from "../components/SectionTitle";
import { useRef, useState } from "react";

type ImageTiltAnimation = {
  className: string;
  children: React.ReactNode;
};
const ImageTiltAnimation = ({ children, className }: ImageTiltAnimation) => {
  const [transformStyle, setTransformStyle] = useState("");
  const imageRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, height, width } =
      imageRef.current.getBoundingClientRect();
    // Mouse position normalization process to 0-1
    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientX - top) / height;
    const tiltX = (relativeY - 0.5) * 3;
    const tiltY = (relativeX - 0.5) * -3;
    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => {
    setTransformStyle("");
  };
  return (
    <div
      ref={imageRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: "transform 0.2s ease-out",
      }}
    >
      {children}
    </div>
  );
};
const ServicesSection = () => {
  return (
    <section className="mt-desktop w-full min-h-screen">
      <SectionTitle
        text="Services"
        icon="/images/serviceMascot.svg"
        subTitle="What We Do ?"
      />
      <div className="flex flex-col gap-6">
        <div className="flex gap-4 w-full max-l:flex-col">
        <ImageTiltAnimation className="relative  w-1/2 max-l:w-full h-[408px] max-sm:h-[280px] ">
          <Image
            src={"/images/service1.webp"}
            alt="service1"
            fill
            className="object-cover absolute hover:brightness-110 hover:transition-all hover:ease-in-out duration-300"
          />
          <h6 className="h6Mont text-secondary absolute z-10 bottom-0 left-0  ">
            Professional Music Production
          </h6>
        </ImageTiltAnimation>
        <ImageTiltAnimation className="relative w-1/2 h-[408px] max-l:w-full max-sm:h-[280px]">
          <Image
            src={"/images/service2.webp"}
            alt="service1"
            fill
            className="object-cover hover:brightness-110 hover:transition-all hover:ease-in-out duration-300"
          />
          <h6 className="h6Mont text-secondary absolute z-10 bottom-0 left-0  ">
            Beat / Loop Design & Sound Design
          </h6>
        </ImageTiltAnimation>
      </div>
      <ImageTiltAnimation className="w-full h-[570px] max-l:h-[408px] relative max-sm:h-[280px]">
        <Image
          src={"/images/service3.webp"}
          alt="service1"
          fill
          className="object-cover absolute hover:brightness-110 hover:transition-all hover:ease-in-out duration-300"
        />
        <h6 className="h6Mont text-secondary absolute z-10 bottom-0 left-0  ">
          Professional Music Production
        </h6>
      </ImageTiltAnimation>
      </div>
    </section>
  );
};

export default ServicesSection;
