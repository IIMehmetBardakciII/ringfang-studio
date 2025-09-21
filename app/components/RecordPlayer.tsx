'use client'
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const RecordPlayer = () => {
    const [isPlay,setIsPlay]=useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);
   useEffect(()=>{
      if(!audioRef.current) return;
      if(isPlay) audioRef.current.play();
      else audioRef.current.pause();
    },[isPlay])

  return (
    <>
    <div className={`relative w-[574px] h-[574px] max-l:w-[243px] max-l:h-[243px] ${isPlay?"recordAnimation":""} `}>
      <Image
        src={"/images/recordPlayer.webp"}
        alt="recordPlayer"
        fill
        className={`object-cover `}
        // loading="lazy" // nextjs default settings this spects
      />
    </div>
        <Image src={"/images/playIcon.svg"} alt="Play Icon" width={60} height={60} className="cursor-pointer" 
        onClick={()=>setIsPlay((prev)=>!prev)}
        />
      <audio ref={audioRef} className="sr-only" src={"/music/sound2.mp3"} loop />

    </>
  );
};

export default RecordPlayer;
