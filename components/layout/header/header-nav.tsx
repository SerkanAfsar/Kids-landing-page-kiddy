import CustomElement from "@/components/custom-element";
import CustomLinkButton from "@/components/ui/custom-link-button";
import { cn } from "@/utils";
import { NavBarItems } from "@/utils/data";

import Link from "next/link";
import { useLayoutEffect } from "react";

export default function HeaderNav({
  className,
  opened,
  setOpened,
}: {
  className?: string;
  opened: boolean;
  setOpened: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  useLayoutEffect(() => {
    document.documentElement.style.overflow = opened ? "hidden" : "";
  }, [opened]);

  return (
    <CustomElement
      as="nav"
      className={cn(
        "fixed inset-0 -ml-60 flex w-60 bg-black p-4 transition-all xl:relative xl:ml-0 xl:w-full xl:bg-inherit xl:p-0",
        opened && "ml-0",
        className,
      )}
    >
      <CustomElement
        as="ul"
        className="flex w-full flex-col items-center gap-4 xl:inline-flex xl:flex-row xl:gap-7.5"
      >
        {NavBarItems.map((item, index) => {
          return (
            <CustomElement
              as="li"
              className="inline-block w-full xl:w-auto"
              key={index}
            >
              <Link
                href={item.url}
                className="inline-block text-lg text-white xl:p-0"
                title={item.title}
              >
                {item.title}
              </Link>
            </CustomElement>
          );
        })}
        <CustomLinkButton
          theme="secondary"
          className="m-2 inline-block w-full text-center xl:m-0 xl:ml-auto xl:w-auto"
          href={"/"}
        >
          Join Now
        </CustomLinkButton>
      </CustomElement>
    </CustomElement>
  );
}
