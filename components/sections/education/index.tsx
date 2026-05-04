import CommonHeader from "@/components/common/common-header";
import CustomElement from "@/components/custom-element";
import bg01 from "@/public/images/educationbg-01.png";
import bg02 from "@/public/images/educationbg-02.png";
import { educationItemData } from "@/utils/data";
import Image from "next/image";
import EducationItem from "./education-item";

export default function Education() {
  return (
    <CustomElement as="section" className="education py-20 xl:py-[150px]">
      <CustomElement className="relative container">
        <Image
          src={bg01}
          width={135}
          height={60}
          className="absolute -left-5 hidden xl:block"
          alt="Education"
        />
        <Image
          src={bg02}
          width={190}
          height={140}
          className="absolute -top-30 -right-5 hidden xl:block"
          alt="Education"
        />
        <CommonHeader
          title="Educational Programs"
          subTitle="Step By Step Systematic Education"
        />
      </CustomElement>
      <CustomElement className="container mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:max-w-277.5!">
        {educationItemData.map((item, index) => (
          <EducationItem item={item} key={index} />
        ))}
      </CustomElement>
    </CustomElement>
  );
}
