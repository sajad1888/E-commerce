import { SubmitHandler, useForm } from "react-hook-form";
import { PaymentFormInputs, PaymentFormSchema } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShoppingCartIcon } from "lucide-react";
import Klarna from "../../../public/klarna.png";
import Stripe from "../../../public/stripe.png";
import Cards from "../../../public/cards.png";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutModal from "./CheckoutModal";
import useCartStore from "../store/cartStore";

export default function PaymentForm() {
  const [isCheckout, setIsCheckout] = useState(false);
  const { clearCart } = useCartStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(PaymentFormSchema),
  });
  const router = useRouter();
  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {
    setIsCheckout(!isCheckout);
    setTimeout(() => {
      clearCart();
      router.push("/cart?step=1");
    }, 2000);
  };
  return (
    <div>
      {isCheckout && <CheckoutModal />}
      <form onSubmit={handleSubmit(handlePaymentForm)}>
        <h2 className="font-medium mb-4">Payment Method</h2>
        <div className="flex flex-col gap-1 mb-6">
          <label
            htmlFor="cartHolder"
            className="text-gray-600 font-medium text-sm"
          >
            Name on cart:{" "}
          </label>
          <input
            type="text"
            id="cartHolder"
            className="outline-0 border-b border-gray-200 py-1 "
            placeholder="Name on cart"
            {...register("cartHolder")}
          />
          {errors.cartHolder && (
            <p className="text-sm text-red-500 font-medium tracking-wide">
              {errors.cartHolder.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1 mb-6">
          <label
            htmlFor="cartNumber"
            className="text-gray-600 font-medium text-sm"
          >
            CartNumber:{" "}
          </label>
          <input
            type="text"
            id="cartNumber"
            className="outline-0 border-b border-gray-200 py-1 "
            placeholder="Cart number"
            {...register("cartNumber")}
          />
          {errors.cartNumber && (
            <p className="text-sm text-red-500 font-medium tracking-wide">
              {errors.cartNumber.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1 mb-6">
          <label
            htmlFor="expirationDate"
            className="text-gray-600 font-medium text-sm"
          >
            ExpirationDate:{" "}
          </label>
          <input
            type="text"
            id="expirationDate"
            className="outline-0 border-b border-gray-200 py-1 "
            placeholder="MM/YY"
            {...register("expirationDate")}
          />
          {errors.expirationDate && (
            <p className="text-sm text-red-500 font-medium tracking-wide">
              {errors.expirationDate.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1 mb-6">
          <label htmlFor="cvv" className="text-gray-600 font-medium text-sm">
            CVV:{" "}
          </label>
          <input
            type="text"
            id="cvv"
            className="outline-0 border-b border-gray-200 py-1 "
            placeholder="CVV"
            {...register("cvv")}
          />
          {errors.cvv && (
            <p className="text-sm text-red-500 font-medium tracking-wide">
              {errors.cvv.message}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Image
            src={Klarna}
            alt="klarna image"
            width={54}
            className="rounded-md"
          />
          <Image
            src={Stripe}
            alt="Stripe image"
            width={54}
            className="rounded-md"
          />
          <Image
            src={Cards}
            alt="Cards image"
            width={54}
            className="rounded-md"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gray-900 text-white mt-6 py-1.5 rounded-lg flex items-center gap-1.5 justify-center cursor-pointer "
        >
          Checkout
          <ShoppingCartIcon className="size-4" />
        </button>
      </form>
    </div>
  );
}
