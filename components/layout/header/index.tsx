"use client";
import CustomElement from "@/components/custom-element";
import CustomSearchInput from "@/components/ui/custom-search-input";
import HeaderBasket from "./header-basket";
import HeaderNav from "./header-nav";
import Logo from "@/components/common/logo";
import { TextAlignJustify, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [opened, setOpened] = useState<boolean>(false);
  const IconComponent = opened ? X : TextAlignJustify;
  return (
    <CustomElement as="header" className="header">
      <CustomElement className="container flex flex-wrap items-center justify-between gap-4">
        <Logo className="order-1" />
        <CustomSearchInput className="order-4 xl:order-2" />

        <IconComponent
          size={30}
          className="order-3 block cursor-pointer text-white xl:hidden"
          onClick={() => setOpened(!opened)}
        />
        <HeaderBasket className="order-2 ml-auto xl:order-4" />
      </CustomElement>
      <CustomElement className="container mt-8 flex items-center justify-between">
        <HeaderNav opened={opened} setOpened={setOpened} />
      </CustomElement>
    </CustomElement>
  );
}
