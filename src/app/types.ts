import * as z from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
};
export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];

export const ShippingFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(3, "Name is short")
    .max(25, "Name is big")
    .regex(/^[آ-یa-zA-Z]+(?:\s+[آ-یa-zA-Z]+)*$/, "Name not valid"),
  email: z
    .string()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email not valid"),
  phone: z
    .string()
    .min(7, "Phone numberr must be between 7 and 11 digits!")
    .max(11, "Phone numberr must be between 7 and 11 digits!")
    .regex(/^\d+$/, "Phone number must contain only numbers!"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "city is required"),
});

export type shippingFormInputs = z.infer<typeof ShippingFormSchema>;

export const PaymentFormSchema = z.object({
  cartHolder: z.string().min(1, "Cart holder is required"),
  cartNumber: z
    .string()
    .min(16, "Cart number is required")
    .max(16, "Cart number is required"),
  expirationDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\d{2}$/, "Expiration dat must be in MM/YY format"),
  cvv: z.string().min(3, "CVV is required").max(3, "CVV is required"),
});

export type PaymentFormInputs = z.infer<typeof PaymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionType = {
  addToCart: (product: CartItemType) => void;
  deleteFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
