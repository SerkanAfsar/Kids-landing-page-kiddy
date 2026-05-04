import CustomElement from "@/components/custom-element";
import Image from "next/image";

export type ServiceItemProps = {
  imageSrc: any;
  title: string;
  description: string;
};
export default function ServiceItem({ item }: { item: ServiceItemProps }) {
  return (
    <CustomElement className="service-item">
      <Image
        src={item.imageSrc}
        width={65}
        height={65}
        className="shrink-0 object-contain object-center"
        alt={item.title}
      />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </CustomElement>
  );
}
