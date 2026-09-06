"use client";

import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";
import useCartStore from "../store/cartStore";

export default function ShoppingCart() {
  const { cart, hasHydrated } = useCartStore();
  if (!hasHydrated) return null;
  return (
    <Link href="/cart" className="relative">
      <ShoppingCartIcon className="size-4 cursor-pointer" />
      <span className="size-4 rounded-full bg-amber-400 text-gray-700 flex items-center justify-center absolute -top-2 -right-2 text-xs font-medium">
        {cart.reduce((acc, item) => acc + Number(item.quantity), 0)}
      </span>
    </Link>
  );
}
