import CustomElement from "@/components/custom-element";
import Link from "next/link";

export default function FooterCopyright() {
  return (
    <CustomElement className="mt-8 block w-full border-t border-[#2C2C2C] p-4 text-center text-xs text-[16px] tracking-[0.48px] text-[#737373]">
      @Copyright. {new Date().getFullYear()} Powered By{" "}
      <Link
        href={"https://www.linkedin.com/feed/"}
        target="_blank"
        className="underline underline-offset-4"
      >
        The Mighty Serkan Afşar
      </Link>
    </CustomElement>
  );
}
