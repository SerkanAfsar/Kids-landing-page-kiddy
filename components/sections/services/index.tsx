import CommonHeader from "@/components/common/common-header";
import CustomElement from "@/components/custom-element";
import { serviceItemData } from "@/utils/data";
import ServiceItem from "./service-item";

export default function ServiceSection() {
  return (
    <CustomElement as="section" className="3xl:mt-20 mt-50 xl:mt-80">
      <CustomElement className="container">
        <CommonHeader subTitle="Providing Good Qualities For Your Loving Kids" />
        <CustomElement className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceItemData.map((elem, index) => (
            <ServiceItem item={elem} key={index} />
          ))}
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
