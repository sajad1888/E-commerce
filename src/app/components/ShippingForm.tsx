import { SubmitHandler, useForm } from "react-hook-form";
import { shippingFormInputs, ShippingFormSchema } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ShippingForm({setShippingForm}:{setShippingForm : (data:shippingFormInputs)=>void}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<shippingFormInputs>({
    resolver: zodResolver(ShippingFormSchema),
  });
  const router = useRouter()
  const handleShippingForm:SubmitHandler<shippingFormInputs> = (data) => {
    setShippingForm(data)
    router.push("/cart?step=3")

  };
  return (
    <form onSubmit={handleSubmit(handleShippingForm)}>
      <h2 className="font-medium mb-4">Shipping Address</h2>
      <div className="flex flex-col gap-1 mb-6">
        <label htmlFor="name" className="text-gray-600 font-medium text-sm">Name: </label>
        <input
          type="text"
          id="name"
          className="outline-0 border-b border-gray-200 py-1 "
          placeholder="Name"
          {...register("name") }
        />
        {errors.name && <p className="text-sm text-red-500 font-medium tracking-wide">{errors.name.message}</p>}
      </div>
      <div className="flex flex-col gap-1 mb-6">
        <label htmlFor="email" className="text-gray-600 font-medium text-sm">Email: </label>
        <input
          type="text"
          id="eamil"
          className="outline-0 border-b border-gray-200 py-1 "
          placeholder="example@gmail.com"
          {...register("email") }
        />
        {errors.email && <p className="text-sm text-red-500 font-medium tracking-wide">{errors.email.message}</p>}
      </div>
      <div className="flex flex-col gap-1 mb-6">
        <label htmlFor="phone" className="text-gray-600 font-medium text-sm">Phone: </label>
        <input
          type="text"
          id="phone"
          className="outline-0 border-b border-gray-200 py-1 "
          placeholder="Phone"
          {...register("phone") }
        />
        {errors.phone && <p className="text-sm text-red-500 font-medium tracking-wide">{errors.phone.message}</p>}
      </div>
      <div className="flex flex-col gap-1 mb-6">
        <label htmlFor="address" className="text-gray-600 font-medium text-sm">Address: </label>
        <input
          type="text"
          id="address"
          className="outline-0 border-b border-gray-200 py-1 "
          placeholder="Your Address"
          {...register("address") }
        />
        {errors.address && <p className="text-sm text-red-500 font-medium tracking-wide">{errors.address.message}</p>}
      </div>
      <div className="flex flex-col gap-1 mb-6">
        <label htmlFor="city" className="text-gray-600 font-medium text-sm">City: </label>
        <input
          type="text"
          id="city"
          className="outline-0 border-b border-gray-200 py-1 "
          placeholder="Your City"
          {...register("city") }
        />
        {errors.city && <p className="text-sm text-red-500 font-medium tracking-wide">{errors.city.message}</p>}
      </div>
      <button
        type="submit"
        className="w-full bg-gray-900 text-white mt-6 py-1.5 rounded-lg flex items-center gap-1.5 justify-center cursor-pointer "
      >
        Countinue
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
