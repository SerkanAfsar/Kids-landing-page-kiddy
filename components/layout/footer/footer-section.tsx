import CustomElement from "@/components/custom-element";
import FooterSectionItem from "./footer-section-item";
import { FooterSectionOneData, FooterSectiontwoData } from "@/utils/data";

export default function FooterSection() {
  return (
    <CustomElement
      as="section"
      className="mt-6 grid! w-full grid-cols-6 justify-between gap-10"
    >
      <FooterSectionItem
        isBigLetter={true}
        title="About Company"
        className="lg:col-span-2"
      >
        <p className="block pr-12 text-[16px] tracking-[0.48px]">
          Sapien luctus lesuada sentus pharetra nisi quisuea aenean eros mus
          magnis arcu vehicula nascetur feugiat
        </p>
      </FooterSectionItem>
      <FooterSectionItem
        className="lg:col-span-1"
        title="Our Services"
        items={FooterSectionOneData}
      />
      <FooterSectionItem
        className="lg:col-span-1"
        title="Useful links"
        items={FooterSectiontwoData}
      />
      <FooterSectionItem className="lg:col-span-2" title="Newsletter">
        <p>Aplications prodize before front end ortals visualize front end</p>
        <CustomElement
          as="input"
          placeholder="Your E-Mail"
          className="w-full border border-[#2C2C2C] bg-[#171717] p-2 text-[16px] text-white placeholder:text-[#737373]"
        />
        <CustomElement
          as="button"
          className="bg-secondary flex w-full items-center justify-center py-3 text-[14px] tracking-[0.42px] text-white"
        >
          Subscribe
        </CustomElement>
      </FooterSectionItem>
    </CustomElement>
  );
}
