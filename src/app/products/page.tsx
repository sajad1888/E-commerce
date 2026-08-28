import React from "react";
import ProductList from "../components/ProductList";

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) {
  const category = (await searchParams).category;
  return (
    <div>
      <ProductList category={category} params="product" />
    </div>
  );
}
