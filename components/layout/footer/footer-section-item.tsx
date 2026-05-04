import CustomElement from "@/components/custom-element";
import { cn } from "@/utils";
import { FooterSectionItemType } from "@/utils/data";
import Link from "next/link";

export type FooterSectionItemProps = {
  title: string;
  isBigLetter?: boolean;
  className?: string;
} & (
  | {
      children?: never;
      items: FooterSectionItemType[];
    }
  | {
      children: React.ReactNode;
      items?: never;
    }
);

export default function FooterSectionItem({
  isBigLetter = false,
  children,
  title,
  className,
  items,
}: FooterSectionItemProps) {
  const Content = () => {
    if (children) return children;
    return (
      <ul className="flex flex-col gap-4">
        {items?.map((elem, index) => (
          <li key={index} className="block w-full">
            <Link href={elem.url} title={elem.title} className="block w-full">
              {elem.title}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <CustomElement
      className={cn(
        "col-span-6 flex w-full flex-col items-start justify-start gap-4 text-[#737373] md:col-span-3",
        className,
      )}
    >
      <h4
        className={cn(
          "font-righteous text-[22px] text-white",
          isBigLetter ? "uppercase" : "capitalize",
        )}
      >
        {title}
      </h4>
      <CustomElement as="article" className="flex w-full flex-col gap-4">
        {Content()}
      </CustomElement>
    </CustomElement>
  );
}
