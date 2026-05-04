import CustomElement from "@/components/custom-element";
import Image from "next/image";

export type StatisticItemProps = {
  img: any;
  title: string;
  description: string;
};

export default function StatisticItem({ item }: { item: StatisticItemProps }) {
  return (
    <CustomElement as="article" className="statistic-item">
      <CustomElement as="header">
        <Image
          src={item.img}
          width={115}
          height={115}
          className="relative z-10 object-contain object-center"
          alt={item.title}
        />
      </CustomElement>
      <CustomElement as="h4">{item.title}</CustomElement>
      <CustomElement as="span">{item.description}</CustomElement>
    </CustomElement>
  );
}
