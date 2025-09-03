import CtaAnimation from "./CtaAnimation"

const Button = ({text,additionalClass}:{text:string,additionalClass?:string}) => {
  return (
    <button type="button" className={`bg-accent text-primary px-[10px] py-[20px] w-fit ${additionalClass}`}>
      <CtaAnimation text={text} iconHeight={32} iconWidth={32}
      iconImageAlt="Cta Icon" iconImageUrl="/images/arrowBlack.svg" textClass="h6Mont"
      additionalClass="gap-4 justify-between" hoverColor="primary"
      />
    </button>
  )
}

export default Button