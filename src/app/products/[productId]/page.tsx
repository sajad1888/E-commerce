import { MinusIcon, PlusIcon, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Klarna from "../../../../public/klarna.png";
import Stripe from "../../../../public/stripe.png";
import Cards from "../../../../public/cards.png";
import ProductInteraction from "@/app/components/ProductInteraction";
import { ProductType } from "@/app/types";

export default async function ProductPage({params, searchParams}:{params:Promise<{id:string}> ;searchParams:Promise<{color:string, size:string}>}) {
  const productData:ProductType = {
    id: 7,
    name: "Nike Ultraboost Pulse ",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 69.9,
    sizes: ["40", "42", "43"],
    colors: ["gray", "pink"],
    images: { gray: "/products/7g.png", pink: "/products/7p.png" },
  };
  const {size, color} = await searchParams
  const selectedSize = (size || productData.sizes[0] as string)
  const selectedColor = (color || productData.colors[0] as string)
  return (
    <div className="mt-8 flex flex-col md:items-start md:flex-row gap-8">
      <div className="relative aspect-square md:aspect-2/3 flex-5/12">
        <Image
          src={productData.images[selectedColor]}
          alt={`${productData.name} image`}
          fill
          className="object-cover lg:object-contain"
        />
      </div>
      <div className="flex-7/12">
        <h1 className="text-xl font-medium mb-6">{productData.name}</h1>
        <p className="text-sm text-gray-600 mb-6">{productData.description}</p>
        <span className="text-xl font-medium">
          ${productData.price.toFixed(2)}
        </span>
        <ProductInteraction produdctData={productData} selectedSize={selectedSize} selectedColor={selectedColor}/>
        <div className="flex items-center gap-1 mt-6">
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
        <p></p>
      </div>
    </div>
  );
}
