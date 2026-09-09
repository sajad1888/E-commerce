"use client";

import Image from "next/image";
import { ProductType } from "../types";
import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";
import { useState } from "react";
import useCartStore from "../store/cartStore";
import { toast } from "react-toastify";

export default function ProductCard({ product }: { product: ProductType }) {
  const { addToCart } = useCartStore();
  const [productType, setProductType] = useState({
    color: product.colors[0],
    size: product.sizes[0],
  });
  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductType((prev) => ({
      ...prev,
      [type]: value,
    }));
  };
  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productType.size,
      selectedColor: productType.color,
    });
    toast.success("Product added to card")
  };
  return (
    <article className="space-y-4 shadow-lg shadow-gray-300 rounded-t-2xl rounded-b-lg overflow-hidden">
      {/* IMAGE */}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-3/4 cursor-pointer">
          <Image
            src={product.images[productType.color]}
            alt={`${product.name} image`}
            fill
            className="hover:scale-105 transition-all duration-300 ease-in-out object-cover"
          />
        </div>
      </Link>
      {/* PRODUCT DETAIL */}
      <div className="ml-4">
        <h3 className="my-4 font-medium">{product.name}</h3>
        <p className="text-sm opacity-60 w-8/10 mb-2 selection:bg-green-500 selection:text-white">
          {product.shortDescription}
        </p>
      </div>
      {/* PRODUCT TYPE */}
      <div className="flex items-center gap-6 ml-4 mb-4">
        {/* SIZE */}
        <div>
          <p>Size</p>
          <select
            className="ring-gray-300 ring-1 outline-green-500 rounded-md w-12.5 mt-1.5 pl-0.5 py-0.5"
            onChange={(e) =>
              handleProductType({ type: "size", value: e.target.value })
            }
          >
            {product.sizes.map((size) => {
              return (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              );
            })}
          </select>
        </div>
        {/* COLORS */}
        <div>
          <p>Colors</p>
          {product.colors.map((color) => {
            return (
              <input
                key={color}
                type="radio"
                value={color}
                className={`cursor-pointer appearance-none size-5 rounded-full border border-gray-300 focus:ring-offset-[1.5px] mt-1.5  mx-1 focus:ring-[1.5px] focus:ring-gray-700 ${productType.color === color ? "ring-[1.5px] ring-offset-[1.5px] ring-gray-700" : ""}`}
                style={{ backgroundColor: color }}
                onChange={(e) =>
                  handleProductType({ type: "color", value: e.target.value })
                }
              />
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-between mx-4 mb-4">
        <h3 className="tracking-wide font-medium">
          ${product.price.toFixed(2)}
        </h3>
        <button
          onClick={handleAddToCart}
          className="flex items-center gap-1.5 outline-0 border border-gray-300 px-2 py-1 rounded-lg shadow-md shadow-gray-200 text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-300 ease-in-out"
        >
          <ShoppingCartIcon className="size-4" /> Add to Card
        </button>
      </div>
    </article>
  );
}
