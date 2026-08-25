import Image from "next/image";
import HomeImage from "../../public/featured.png"
import ProductList from "./components/ProductList";
export default function HomePage() {
  return (
    <div>
      <div className="relative aspect-3/1 mb-12 mt-6">
        <Image src={HomeImage} alt="featured product" fill/>
      </div>
      <div>
        <ProductList/>
      </div>
    </div>
  );
}
