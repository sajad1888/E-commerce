"use client";

import {
  Briefcase,
  Footprints,
  Glasses,
  Hand,
  Shirt,
  ShoppingBasket,
  Venus,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  {
    name: "All",
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "T-shirts",
    icon: <Shirt className="w-4 h-4" />,
    slug: "t-shirts",
  },
  {
    name: "Shoes",
    icon: <Footprints className="w-4 h-4" />,
    slug: "shoes",
  },
  {
    name: "Accessories",
    icon: <Glasses className="w-4 h-4" />,
    slug: "accessories",
  },
  {
    name: "Bags",
    icon: <Briefcase className="w-4 h-4" />,
    slug: "bags",
  },
  {
    name: "Dresses",
    icon: <Venus className="w-4 h-4" />,
    slug: "dresses",
  },
  {
    name: "Jackets",
    icon: <Shirt className="w-4 h-4" />,
    slug: "jackets",
  },
  {
    name: "Gloves",
    icon: <Hand className="w-4 h-4" />,
    slug: "gloves",
  },
];

export default function Categories() {
  const searchParms = useSearchParams();
  const selectedCategory = searchParms.get("category");
  const router = useRouter();
  const pathName = usePathname();
  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParms);
    params.set("category", value || "all");
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="bg-gray-100 flex items-center justify-between overflow-auto gap-x-6 p-1.5 px-4 mb-4 rounded-lg">
      {categories.map((category) => {
        return (
          <div
            className="w-full flex flex-row justify-center items-center"
            key={category.name}
          >
            {" "}
            <div
              className={`${category.slug === selectedCategory ? "bg-white text-gray-500" : ""} transition-all duration-200 whitespace-nowrap flex items-center cursor-pointer gap-1 px-4 py-1 font-medium rounded-md text-gray-800`}
              onClick={() => handleChange(category.slug)}
            >
              {category.icon} {category.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}
