import { SearchIcon } from "lucide-react";

export default function Search() {
  return (
    <div className="hidden sm:flex gap-1.5 p-1 items-center justify-center shadow-md rounded-lg ring-1 ring-gray-200">
      <SearchIcon className="opacity-60 size-6" />
      <input
        type="text"
        className="w-full outline-0 text-sm font-medium tracking-wide text-gray-800"
        placeholder="Search"
        id="search"
      />
    </div>
  );
}
