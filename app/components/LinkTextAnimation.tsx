type Prop = {
  text: string;
  textStyle:string;
};
const LinkTextAnimation = ({ text,textStyle }: Prop) => {
  return (
    <div className={`hoverAnimation2 ${textStyle}`}>
      <span className="inline-block ">{text}</span>
      <span >{text}</span>
      <span>{text}</span>
      <span>{text}</span>
      <span>{text}</span>
    </div>
  );
};

export default LinkTextAnimation;
