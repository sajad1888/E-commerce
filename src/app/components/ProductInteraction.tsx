"use client";

import { MinusIcon, PlusIcon, ShoppingCart } from "lucide-react";
import { ProductType } from "../types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import useCartStore from "../store/cartStore";
import { toast } from "react-toastify";

export default function ProductInteraction({
  produdctData,
  selectedColor,
  selectedSize,
}: {
  produdctData: ProductType;
  selectedColor: string;
  selectedSize: string;
}) {
  const { addToCart } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();
  const pathName = usePathname();
  const searchParms = useSearchParams();
  const handleChangeType = (type: string, value: string) => {
    const params = new URLSearchParams(searchParms.toString());
    params.set(type, value);
    router.push(`${pathName}?${params.toString()}`);
  };
  const handleAddToCart = () => {
    addToCart({
       ...produdctData, 
       quantity, 
       selectedColor, 
       selectedSize
       });
       toast.success("Product add to cart")
  };
  return (
    <div>
      <div className="mt-8">
        <span className="text-sm text-gray-500">Size</span>
        <div className="flex items-center gap-2 mb-4 mt-1.5">
          {produdctData.sizes.map((size) => {
            return (
              <div
                key={size}
                className="relative border size-fit flex items-center justify-center"
              >
                <input
                  type="radio"
                  id={size}
                  name={size}
                  value={size}
                  className={`appearance-none peer size-5 ring-1 ring-offset-1 focus:ring-gray-900 focus:bg-black  ${selectedSize === size ? "ring-gray-900 bg-black " : "ring-gray-400"}`}
                  onClick={() => handleChangeType("size", size)}
                />
                <label
                  htmlFor={size}
                  className={`absolute peer-focus:text-white ${selectedSize === size ? "text-white" : "text-gray-700 "} text-sm`}
                >
                  {size}
                </label>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <span className="text-sm text-gray-500">Color</span>
        <div className="flex items-center gap-2 mb-4 mt-1.5">
          {produdctData.colors.map((color) => {
            return (
              <div
                key={color}
                className="relative border size-fit flex items-center justify-center"
              >
                <input
                  type="radio"
                  id={color}
                  className={`appearance-none size-5 ring-1 ring-offset-2 ${selectedColor === color ? "ring-gray-900" : "ring-gray-400"}`}
                  style={{ backgroundColor: color }}
                  onClick={() => handleChangeType("color", color)}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <span className="text-sm text-gray-500">Quantity</span>
        <div className="flex items-center gap-2 mt-1.5">
          <button
            className={`p-0.5 border border-gray-400 ${quantity <= 1 ? "cursor-not-allowed" : ""}`}
            onClick={() => setQuantity((q) => q - 1)}
            disabled={quantity <= 1}
          >
            <MinusIcon className="size-4" />
          </button>
          <span>{quantity}</span>
          <button
            className="p-0.5 border border-gray-400"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <PlusIcon className="size-4" />
          </button>
        </div>
      </div>
      <button
        onClick={handleAddToCart}
        className="w-full flex items-center justify-center text-white tesxt-sm py-1 bg-gray-900 rounded-md gap-1 mt-6"
      >
        <PlusIcon className="size-4" />
        Add to Cart
      </button>
      <button className="w-full flex items-center justify-center text-gray-900 tesxt-sm py-1 border border-gray-400 shadow-md rounded-md gap-1.5 mt-3">
        <ShoppingCart className="size-4" />
        Buy this item
      </button>
    </div>
  );
}
