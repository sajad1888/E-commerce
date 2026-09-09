import { Suspense } from "react";
import CartClient from "./CartClient";

export default function page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CartClient />
    </Suspense>
  )
}
