import Image from "next/image";
import CustomElement from "../custom-element";
import bearImg from "@/public/images/bear.png";
import CustomLinkButton from "../ui/custom-link-button";
import hero01 from "@/public/images/hero-01.png";
import hero02 from "@/public/images/hero-02.png";
import hero03 from "@/public/images/hero-03.png";
import hero04 from "@/public/images/hero-04.png";

export default function HeroSection() {
  return (
    <CustomElement as="section" className="hero-section">
      <CustomElement className="container -mb-10 flex items-center justify-between gap-9 text-white">
        <CustomElement className="flex w-full flex-5 flex-col items-center justify-center gap-4 text-center xl:max-w-[540px] xl:items-start xl:justify-start xl:gap-1 xl:text-left">
          <Image
            src={bearImg}
            width={60}
            height={65}
            alt="beer"
            className="-mb-3 -ml-3 hidden xl:block"
          />
          <CustomElement as="h1" className="font-righteous">
            Welcome to Kiddy Rainbow Slime CO.
          </CustomElement>
          <CustomElement
            as="p"
            className="font-poppins text-[17px] font-normal text-[#550964]"
          >
            Formulate innovative web-readiness and installed base ideas.
            Distinctively integrate high-payoff paradigms without next
            generation systems disseminate holistic e-services through customer
            directed expertise.
          </CustomElement>
          <CustomLinkButton
            href={"/"}
            theme="primary"
            className="mt-4 rounded-sm border-[#9C29B2]"
          >
            Join Now
          </CustomLinkButton>
        </CustomElement>
        <CustomElement className="mr-2 hidden flex-6 flex-col items-center justify-end gap-2 xl:flex">
          <CustomElement className="flex w-full items-center justify-end">
            <Image
              src={hero01}
              width={350}
              height={230}
              alt="hero1"
              className="mr-10"
            />
            <Image src={hero02} width={275} height={185} alt="hero1" />
          </CustomElement>
          <CustomElement className="flex w-full items-center gap-2">
            <Image
              src={hero03}
              width={155}
              height={175}
              alt="hero1"
              className="ml-auto"
            />
            <Image src={hero04} width={365} height={245} alt="hero1" />
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
