"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Trash2Icon } from "lucide-react";
import ShippingForm from "../components/ShippingForm";
import PaymentForm from "../components/PaymentForm";
import { useState } from "react";
import Image from "next/image";
import useCartStore from "../store/cartStore";
import { shippingFormInputs } from "../types";
const steps = [
  { id: 1, title: "Shopping Cart" },
  { id: 2, title: "Shipping Address" },
  { id: 3, title: "Payment method" },
];

export default function CartPage() {
  const { cart, deleteFromCart } = useCartStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeStep = parseInt(searchParams.get("step") || "1");
  const [shippingForm, setShippingForm] = useState<shippingFormInputs>();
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
      <div className="w-full flex flex-col lg:flex-row gap-4 lg:gap-8 mt-4 lg:mt-8">
        {/* ITEMS */}
        <div className="w-full felx-7/12 border border-gray-100 shadow-lg rounded-lg gap-8 p-8">
          {" "}
          <h2
            className={`${activeStep === 1 ? "block" : "hidden"} mb-6 font-medium text-lg`}
          >
            Cart Items
          </h2>
          {activeStep === 1 ? (
            cart.length === 0 ? (
              <p className="p-4 flex items-center justify-center font-medium text-xl text-gray-900">
                Your bascket is empty
              </p>
            ) : (
              cart.map((cartItem) => {
                return (
                  <div
                    key={
                      cartItem.id +
                      cartItem.selectedColor +
                      cartItem.selectedSize
                    }
                    className="flex max-sm:items-start items-center justify-between gap-4 lg:gap-8 max-sm:mb-4.5 mb-4"
                  >
                    <div className="relative size-24 md:size-32 bg-gray-50 overflow-hidden rounded-lg">
                      <Image
                        src={cartItem.images[cartItem.selectedColor]}
                        alt="cart-item-image"
                        fill
                        className="object-contain cursor-pointer"
                        onClick={()=>{router.push(`/products/${cartItem.id}`)}}
                      />
                    </div>
                    <div className="flex-1 max-sm:w-3/10">
                      <h4 className="font-medium tracking-wide text-sm lg:text-md mb-0.5 lg:mb-2 overflow-hidden whitespace-nowrap text-ellipsis">
                        {cartItem.name}
                      </h4>
                      <div className="*:text-gray-500 *:text-xs mb-2 lg:mb-4 space-y-1">
                        <p>Quantity: {cartItem.quantity}</p>
                        <p>Size: {cartItem.selectedSize}</p>
                        <p>Color: {cartItem.selectedColor}</p>
                      </div>
                      <p className="font-medium">${cartItem.price}</p>
                    </div>
                    <div className="flex items-center h-25">
                      <button onClick={() => deleteFromCart(cartItem)}>
                        <Trash2Icon className="size-5.5 lg:size-7 bg-red-300 text-red-700 p-1 rounded-full" />
                      </button>
                    </div>
                  </div>
                );
              })
            )
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p>Please fill in the shipping form</p>
          )}
        </div>
        {/* DETAILS */}
        {cart.length >= 1 && (
          <div className="flex-5/12 shadow-lg border border-gray-100 rounded-lg p-6 w-full h-max">
            <h2 className="font-medium mb-2">Cart Details</h2>
            <div className="border-b border-b-gray-400 py-4 flex flex-col gap-2 *:flex *:items-center *:justify-between">
              <div>
                <h3 className="text-gray-500">Subtotal</h3>
                <p className="font-medium">
                  $
                  {cart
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
                {cart
                  .reduce((ass, item) => ass + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            {activeStep === 1 && (
              <button
                onClick={() => {
                  router.push("/cart?step=2", { scroll: false });
                }}
                className="w-full bg-gray-900 text-white mt-4 py-1.5 rounded-lg flex items-center gap-1.5 justify-center cursor-pointer"
              >
                Countinue
                <ArrowRight className="size-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
