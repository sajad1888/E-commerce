import Link from "next/link";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Filter from "./Filter";
import { products } from "../data/data";

// TEMORARY


export default function ProductList({category, params}:{category:string, params: "homepage" | "product"}) {
  return (
    <div className="w-full">
      <Categories/>
      {params === "product" && <Filter/>}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
        {products.map((product) => {
          return <ProductCard key={product.id} product={product} />;
        })}
      </div>
      <Link href={category ? `/products/?category=${category}`: "/products"} className="flex justify-end mt-4 mr-1 underline text-sm text-gray-500">View all products</Link>
    </div>
  );
}
