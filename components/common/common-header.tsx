import CustomElement from "../custom-element";
import Image from "next/image";
type CommonHeaderProps = {
  image?: any;
  title?: string;
  subTitle: string;
};
export default function CommonHeader({
  subTitle,
  image,
  title,
}: CommonHeaderProps) {
  return (
    <CustomElement className="mx-auto flex w-full max-w-135 flex-col items-center justify-center gap-6 text-center">
      {image && <Image src={image} width={50} height={50} alt={title || ""} />}
      {title && (
        <CustomElement
          className="font-righteous text-[20px] leading-[0.6px] font-normal tracking-[0.6px] text-[#9C29B2]"
          as="span"
        >
          {title}
        </CustomElement>
      )}
      <CustomElement
        as="h2"
        className="leading-12 tracking-wider text-[#2E0336]!"
      >
        {subTitle}
      </CustomElement>
    </CustomElement>
  );
}
