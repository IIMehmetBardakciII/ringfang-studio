import { works } from "@/constant"
import SectionTitle from "../components/SectionTitle"
import WorksComponent from "../components/WorksComponent"


const Work = () => {
  return (
    <section className="w-full min-h-screen mt-desktop">
      <SectionTitle text="Work" icon="/images/workMascot.svg" subTitle="Hear The Bite" />
        <div className="flex flex-col gap-[88px] max-l:gap-[90px]">
          <WorksComponent works={works[0]} />
        <WorksComponent works={works[1]} isRight />

        </div>
      
    </section>
  )
}

export default Work