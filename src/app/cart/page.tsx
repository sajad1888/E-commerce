"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CartItemsType } from "../types";
import { ArrowRight } from "lucide-react";
const steps = [
  { id: 1, title: "Shopping Cart" },
  { id: 2, title: "Shipping Address" },
  { id: 3, title: "Payment method" },
];

const cartItems: CartItemsType = [
  {
    id: 1,
    name: "Adidas CoreFit T-Shirt",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
    quantity: 2,
    selectedSize: "m",
    selectedColor: "gray",
  },
  {
    id: 2,
    name: "Puma Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: { gray: "/products/2g.png", green: "/products/2gr.png" },
    quantity: 1,
    selectedSize: "l",
    selectedColor: "green",
  },
  {
    id: 3,
    name: "Nike Air Essentials Pullover",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 69.9,
    sizes: ["s", "m", "l"],
    colors: ["green", "blue", "black"],
    images: {
      green: "/products/3gr.png",
      blue: "/products/3b.png",
      black: "/products/3bl.png",
    },
    quantity: 3,
    selectedSize: "s",
    selectedColor: "blue",
  },
];
export default function CartPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeStep = parseInt(searchParams.get("step") || "1");
  console.log(activeStep);
  return (
    <div className="flex flex-col gap-8 mt-12 items-center justify-center">
      {/* TITLE */}
      <h1 className="font-medium text-2xl">Your Shopping Cart</h1>
      {/* STEPS */}
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => {
          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`font-medium flex items-center justify-center rounded-full text-white ${activeStep === step.id ? "bg-gray-900 size-8 " : "bg-gray-400 size-7"}`}
              >
                {step.id}
              </div>
              <p
                className={`p-3  ${activeStep === step.id ? "border-b-2 border-b-gray-900 font-medium text-gray-900 text-md" : "border-b-2 border-gray-400 text-gray-500 text-sm"}`}
              >
                {step.title}
              </p>
            </div>
          );
        })}
      </div>
      {/* ItEMS & DETAILS */}
      <div className="w-full flex flex-col items-center lg:flex-row gap-4 lg:gap-8 mt-4 lg:mt-8">
        {/* ITEMS */}
        <div className="flex-7/12 border">cart items</div>
        {/* DETAILS */}
        <div className="flex-5/12 shadow-lg border border-gray-100 rounded-lg p-6 w-full">
          <h2 className="font-medium mb-2">Cart Details</h2>
          <div className="border-b border-b-gray-400 py-4 flex flex-col gap-2 *:flex *:items-center *:justify-between">
            <div>
              <h3 className="text-gray-500">Subtotal</h3>
              <p className="font-medium">
                $
                {cartItems
                  .reduce((ass, item) => ass + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div>
              <h3 className="text-gray-500">Discount(10%)</h3>
              <p className="font-medium text-red-500">-$10</p>
            </div>
            <div>
              <h3 className="text-gray-500">Shipping Fee</h3>
              <p className="font-medium">$10</p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <h3 className="font-medium ">Total</h3>
            <p className="font-medium">
              $
              {cartItems
                .reduce((ass, item) => ass + item.price * item.quantity, 0)
                .toFixed(2)}
            </p>
          </div>
          {activeStep === 1 && (
            <button
              onClick={() => router.push("/cart?step=2", { scroll: false })}
              className="w-full bg-gray-900 text-white mt-4 py-1.5 rounded-lg flex items-center gap-1.5 justify-center cursor-pointer"
            >
              Countinue
              <ArrowRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
