import logoImg from "@/public/images/logo.png";
import { cn } from "@/utils";
import Image from "next/image";
export default function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={logoImg}
      width={120}
      height={80}
      className={cn("shrink-0 grow-0", className)}
      alt="Logo"
    />
  );
}
