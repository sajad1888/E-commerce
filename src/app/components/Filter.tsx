"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";


export default function Filter() {
  const searchParms = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParms);
    params.set("sort", value);
    router.push(`${pathName}?${params.toString()}`);
  };
  return (
    <div className="flex items-center justify-end my-4 gap-2">
      <span>Sort by: </span>
      <select
        name="sort"
        id="sort"
        className="ring-1 ring-gray-500 p-1 rounded-md outline-1.5 outline-green-500 shadow-md"
        onChange={(e) => {
          handleFilter(e.target.value);
        }}
      >
        <option value="new">Newest</option>
        <option value="old">Oldest</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
}
