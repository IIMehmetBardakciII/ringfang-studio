import WorkImage from "./WorkImage";

type WorkItem = {
  name: string;
  lefttext: string;
  rightText: string;
  imageUrl: string;
};

type WorksComponentProps = {
  works: WorkItem[];
  isRight?: boolean;
};

const WorksComponent = ({ works,isRight}: WorksComponentProps) => {
      if (works.length < 3) return null; // 3 item bekleniyor
  const [first, second, third] = works;

  return (
     <div className="flex flex-col gap-[88px] max-l:gap-[90px] max-sm:gap-12">
      {/* Top image */}
      <WorkImage item={first} full />

      {/* Bottom two images */}
      <div
        className={`w-full flex gap-4 max-l:flex-col max-l:gap-[90px] ${
          isRight ? "flex-row-reverse" : ""
        }`}
      >
        <WorkImage item={second} full />
        <WorkImage item={third} half />
      </div>
    </div>
  );
};

export default WorksComponent;
