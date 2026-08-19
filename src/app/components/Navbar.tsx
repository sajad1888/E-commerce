import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo.png";
export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 pb-4 flex justify-between items-center">
      {/* LEFT */}
      <Link href="/" className="flex items-center gap-1">
        <Image
          src={Logo}
          alt="Logo"
          width={36}
          height={36}
          className="size-6 md:size-9 "
        />
        <h1 className="hidden md:block text-md font-medium tracking-wider">TRENDLAMA.</h1>
      </Link>
      {/* RIGHT */}
      <div>Right</div>
    </nav>
  );
}
