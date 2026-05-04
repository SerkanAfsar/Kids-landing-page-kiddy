import CustomElement from "@/components/custom-element";
import { ShoppingCart } from "lucide-react";

export default function HeaderBasket({ className }: { className?: string }) {
  return (
    <CustomElement className={className}>
      <ShoppingCart size={25} className="text-white" />
    </CustomElement>
  );
}
