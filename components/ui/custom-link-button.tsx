import { cn } from "@/utils";
import Link from "next/link";

type CustomLinkButtonProps = {
  theme: "primary" | "secondary" | "white";
} & React.ComponentPropsWithoutRef<typeof Link>;
export default function CustomLinkButton({
  theme,
  className,
  ...rest
}: CustomLinkButtonProps) {
  const themesList = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-primary",
    white: "bg-[#EEE8EF] text-primary border-2 border-[#9C29B2]",
  }[theme];
  return (
    <Link
      {...rest}
      className={cn(
        "font-poppins rounded-md px-7 py-1 text-[17px] font-semibold",
        className,
        themesList,
      )}
    />
  );
}
