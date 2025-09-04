"use client";

import Image from "next/image";
import { useRef, useState } from "react";
type WorkItem = {
  name: string;
  lefttext: string;
  rightText: string;
  imageUrl: string;
};

type WorkImageProps = {
  item: WorkItem;
  full?: boolean; // büyük resim mi?
  half?: boolean; // küçük resim mi?
};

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
const WorkImage = ({ item, full, half }: WorkImageProps) => {
  return (
    <div className={`w-full h-fit hover:brightness-110 hover:transition-all hover:ease-in-out duration-300 ${half ? "w-1/2 max-l:w-full" : ""}`}>
      <ImageTiltAnimation
        className={`w-full relative   ${
          full
            ? "h-[750px] max-sm:h-[300px]"
            : "h-[370px] max-l:h-[750px] max-sm:h-[300px]"
        }`}
      >
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover max-sm:object-top"
        />
      </ImageTiltAnimation>
      <div className="flex w-full justify-between max-sm:flex-col max-sm:gap-2">
        <p className="paragraphMont text-secondary">{item.lefttext}</p>
        <div className="flex flex-col items-end max-sm:items-start">
          <p className="paragraphMont text-secondary">{item.rightText}</p>
          <h6 className="h6Mont text-accent text-end">{item.name}</h6>
        </div>
      </div>
    </div>
  );
};

export default WorkImage;
