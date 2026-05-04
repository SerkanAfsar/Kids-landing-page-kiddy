import CommonHeader from "@/components/common/common-header";
import CustomElement from "@/components/custom-element";
import star from "@/public/images/star.png";
import Image from "next/image";

export default function StarFormSection() {
  return (
    <CustomElement as="section" className="starform-section mt-[90px]">
      <CustomElement className="container">
        <Image
          src={star}
          width={58}
          height={62}
          className="absolute top-7 left-30 hidden xl:block"
          alt="star"
        />
        <Image
          src={star}
          width={58}
          height={62}
          className="absolute right-30 bottom-7 hidden xl:block"
          alt="star"
        />
        <CommonHeader
          title="GET IN TOUCH"
          subTitle="Needs Help? Let’s Get in Touch"
        />
        <CustomElement className="mt-[40px] grid grid-cols-2 gap-4">
          <CustomElement
            as="input"
            className="starform-input col-span-2 xl:col-span-1"
            placeholder="Your Name"
          />
          <CustomElement
            as="input"
            className="starform-input col-span-2 xl:col-span-1"
            placeholder="Your EMail"
          />
          <CustomElement
            as="input"
            className="starform-input col-span-2"
            placeholder="Subject"
          />
          <CustomElement
            as="textarea"
            className="starform-input col-span-2"
            placeholder="Message"
            rows={8}
          />
          <CustomElement className="col-span-2 place-items-center items-center text-center">
            <CustomElement
              as="button"
              className="bg-secondary font-righteous inline-block w-[270px] cursor-pointer rounded-md p-3 text-white"
            >
              Submit
            </CustomElement>
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
