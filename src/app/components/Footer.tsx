import Image from "next/image";
import Logo from "../../../public/logo.png";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-gray-900 mt-12 grid grid-cols-1 md:grid-cols-4 gap-6 p-8 rounded-md">
      <div className="space-y-2 flex items-center md:items-stretch flex-col mb-6">
        <Link
          href="/"
          className="text-white flex gap-1 items-center font-medium tracking-wider"
        >
          <Image
            src={Logo}
            alt="Logo"
            width={36}
            height={36}
            className="size-6 md:size-9 "
          />
          TRENDLAMA.
        </Link>
        <p className="text-gray-500">&copy; 2026 Trendlama</p>
        <p className="text-gray-500">all rights reserved</p>
      </div>
      <div className="mb-4">
        <h2 className="text-white text-center mb-4">Links</h2>
        <ul className="text-gray-500 flex flex-col items-center gap-3.5">
          <li>
            <Link href="/">HomePage</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/teams">Teams of Service</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy Policy</Link>
          </li>
        </ul>
      </div>
      <div className="mb-4">
        <h2 className="text-white text-center mb-4">Links</h2>
        <ul className="text-gray-500 flex flex-col items-center gap-3.5">
          <li>
            <Link href="/">HomePage</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/teams">Teams of Service</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy Policy</Link>
          </li>
        </ul>
      </div>
      <div className="mb-4">
        <h2 className="text-white text-center mb-4">Links</h2>
        <ul className="text-gray-500 flex flex-col items-center gap-3.5">
          <li>
            <Link href="/">HomePage</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/teams">Teams of Service</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy Policy</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
