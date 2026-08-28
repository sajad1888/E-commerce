import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";

export default function ShoppingCart() {
  return (
    <Link href="/cart" className="relative">
      <ShoppingCartIcon className="size-4 cursor-pointer" />
      <span className="size-4 rounded-full bg-amber-400 text-gray-700 flex items-center justify-center absolute -top-2 -right-2 text-xs font-medium">
        0
      </span>
    </Link>
  );
}
