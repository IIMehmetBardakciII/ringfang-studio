import Image from "next/image"
import Button from "../components/Button"
import HeaderAnimation from "../components/HeaderAnimation"

const HeroSection = () => {
  return (
    <header className="w-full h-full   relative">
      <p className="heroDescription l:w-[796px] w-full mt-[72px]">Where flowing loops meet sharp energy — RingFang Studio transforms sound into an unforgettable experience.</p>
      <Button text="Listen to Our Work" additionalClass="mt-14" />
      <div className="absolute sm:-top-10 top-0 z-[-20] left-1/2 -translate-x-1/2 l:w-[924px] l:h-[924px] sm:ml-20 sm:w-[636.3px] sm:h-[636.3px] w-[529.24px] h-[529.24px]">
        <Image src={"/images/heroImage.webp"} alt="Hero Image" fill className="object-cover"  priority/>
      </div>
      <div className="relative z-20 w-full h-full flex flex-col  items-center  l:mt-[100px] mt-[120px]">
        <p className=" heroSubTitle sm:self-end">BITE THE SOUL OF MUSIC</p>
        <div className="header1 w-full  relative h-[1em]">
            <HeaderAnimation text="RINGFANG" color="#f2eadf"/>
        </div>

      </div>
    </header>
  )
}

export default HeroSection