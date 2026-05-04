import CommonHeader from "@/components/common/common-header";
import CustomElement from "@/components/custom-element";
import bookImage from "@/public/images/book.png";
import { ClassItemsData } from "@/utils/data";
import ClassItem from "./class-item";

export default function OurClasses() {
  return (
    <CustomElement as="section" className="our-classes mt-20 pb-20">
      <CustomElement className="container">
        <CommonHeader
          image={bookImage}
          title="On Going Classes"
          subTitle="Take The Classes Start Learning From Today"
        />
      </CustomElement>
      <CustomElement className="container mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {ClassItemsData.map((item, index) => (
          <ClassItem item={item} key={index} />
        ))}
      </CustomElement>
    </CustomElement>
  );
}
