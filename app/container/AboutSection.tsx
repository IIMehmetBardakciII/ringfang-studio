import SectionTitle from "../components/SectionTitle";
import RecordPlayer from "../components/RecordPlayer";

const About = () => {
  return (
    <section className=" l:h-[716px] max-sm:h-full h-[400px] flex  items-center gap-4 w-full   mt-desktop ">
      {/* Left Side */}
      <div className="flex-1 sm:pt-[106px] max-sm:flex max-sm:flex-col max-sm:gap-10 max-sm:items-center max-sm:h-full  ">
        <SectionTitle text="Brand" icon="/images/brandMascot.svg" subTitle="The Loop Meets the Fang" />
        <p className="paragraphMont text-paragraph w-full max-sm:text-center">
          RingFang Studio was founded to celebrate the union of flowing ‘loops’
          and sharp, striking ‘fang’ energy. Following the pulse of repeating
          rhythms, we inject them with a unique bite — a character that sinks
          into the soul of music. Here, every sound loop becomes a living,
          breathing force within our walls.
        </p>
      </div>
      {/* Right Side */}

      <div className="flex-1  h-full flex flex-col items-center justify-center max-sm:hidden">
        <RecordPlayer />
      </div>
    </section>
  );
};

export default About;
