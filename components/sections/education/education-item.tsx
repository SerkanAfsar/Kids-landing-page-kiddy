import CustomElement from "@/components/custom-element";
import Image from "next/image";
import Link from "next/link";

export type EducationItemProps = {
  title: string;
  description: string;
  image: any;
};

export default function EducationItem({ item }: { item: EducationItemProps }) {
  return (
    <CustomElement as="article" className="education-item">
      <Image
        src={item.image}
        width={175}
        height={185}
        className="shrink-0 grow-0 object-contain object-center"
        alt={item.title}
      />
      <CustomElement as="header">
        <CustomElement as="h3">{item.title}</CustomElement>
        <CustomElement as="p">{item.description}</CustomElement>
        <Link href={"/"} className="">
          Read More
        </Link>
      </CustomElement>
    </CustomElement>
  );
}
