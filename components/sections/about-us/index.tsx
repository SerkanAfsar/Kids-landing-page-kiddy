import CustomElement from "@/components/custom-element";
import CustomLinkButton from "@/components/ui/custom-link-button";
import img01 from "@/public/images/about01.png";
import img02 from "@/public/images/about02.png";
import img03 from "@/public/images/about03.png";
import Image from "next/image";
import AboutUsCounter from "./about-us-counter";
import { AboutUsCounterData } from "@/utils/data";

export default function AboutUsSection() {
  return (
    <CustomElement as={"section"} className="about-us mt-28">
      <CustomElement className="container flex flex-col flex-wrap gap-4 xl:flex-row">
        <CustomElement className="about-us-info text-center xl:text-left">
          <h4>More About Us</h4>
          <h5>Special Care For Your Children</h5>
          <p>
            Formulate innovative web-readiness and installed base ideas.
            Distinctively integrate high-payoff paradigms without next
            generation systems disseminate holistic e-services through customer
            directed expertise.
          </p>
          <CustomLinkButton
            theme="white"
            className="inline-flex items-center justify-center"
            href={"/"}
          >
            Learn More
          </CustomLinkButton>
        </CustomElement>
        <CustomElement className="mt-10 flex flex-1 flex-col flex-nowrap flex-wrap items-start justify-center gap-4 md:flex-row xl:mt-0 xl:gap-0">
          <Image
            src={img01}
            width={285}
            height={205}
            alt="img1"
            className="z-20 shrink-0 grow-0 object-contain object-center shadow-xl xl:mt-[170px]"
          />
          <Image
            src={img02}
            width={285}
            height={205}
            alt="img1"
            className="z-10 shrink-0 grow-0 object-contain object-center shadow-xl xl:-mx-[140px] xl:mt-20 xl:mt-[85px]"
          />
          <Image
            src={img03}
            width={285}
            height={205}
            alt="img1"
            className="z-0 shrink-0 grow-0 object-contain object-center shadow-xl"
          />
        </CustomElement>
      </CustomElement>
      <CustomElement className="container mt-10 flex flex-wrap items-center justify-center gap-12 text-center xl:max-w-232.5 xl:gap-24">
        {AboutUsCounterData.map((item, index) => (
          <AboutUsCounter item={item} key={index} />
        ))}
      </CustomElement>
    </CustomElement>
  );
}
