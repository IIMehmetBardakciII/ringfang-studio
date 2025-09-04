import Button from "../components/Button"

const ContactSection = () => {
  return (
    <section className="mt-desktop w-full h-[730px] max-l:h-[290px] relative overflow-clip">
      <h2 className="contactHeader absolute -right-20 max-l:right-0 top-0 max-l:top-8 z-[2]">RINGFANG</h2>
      <h4 className="contactMiddleText absolute left-1/2 top-1/2 w-full -translate-y-1/2 -translate-x-1/2 text-center bg-primary z-10">Let’s Bite Into Your Next Project</h4>
      <h2 className="contactHeader absolute left-0 bottom-0 max-l:bottom-8 z-[2]">Studio</h2>
      <Button text="Let's Do It!" additionalClass="absolute z-[10] bottom-25 max-l:bottom-10 max-sm:bottom-0 right-0" />
    </section>
  )
}

export default ContactSection