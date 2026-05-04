import CustomElement from "@/components/custom-element";
import Image from "next/image";

export type ClassItemProps = {
  image: any;
  title: string;
  price: number;
  description: string;
  age: string;
  time: string;
  capacity: string;
};

export default function ClassItem({ item }: { item: ClassItemProps }) {
  return (
    <CustomElement as="article" className="class-item">
      <Image
        src={item.image}
        width={225}
        height={190}
        className="w-full rounded-md object-contain object-center"
        alt={item.title}
      />
      <CustomElement as="header">
        <CustomElement as="h5">{item.title}</CustomElement>
        <CustomElement className="price">${item.price}</CustomElement>
      </CustomElement>
      <CustomElement as="p">{item.description}</CustomElement>
      <CustomElement className="info-section">
        <CustomElement className="item">
          <h4>Age:</h4>
          <span>{item.age}</span>
        </CustomElement>
        <CustomElement className="item">
          <h4>Time:</h4>
          <span>{item.time}</span>
        </CustomElement>
        <CustomElement className="item">
          <h4>Capacity:</h4>
          <span>{item.capacity}</span>
        </CustomElement>
      </CustomElement>
      <CustomElement as="button">Read more</CustomElement>
    </CustomElement>
  );
}
