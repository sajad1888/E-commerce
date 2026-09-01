import { Heart } from "lucide-react";

export default function CheckoutModal() {
  return (
    <div className="absolute top-0 left-0 w-full h-full bg-gray-800/30 flex items-center justify-center overflow-hidden z-100">
      <p className="p-6 md:p-8 lg:p-12 bg-white rounded-xl font-medium lg:text-xl flex items-center gap-1">
        <Heart className="size-6 text-red-500" />
        Your Checkout successfully
        <Heart className="size-6 text-red-500" />
      </p>
    </div>
  );
}
