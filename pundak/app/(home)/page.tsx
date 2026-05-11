import Banner from "@/components/Banner";
import FeaturedProducts from "@/components/FeaturedProducts";
import StoreInfo from "@/components/StoreInfo";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Banner />
      <StoreInfo />
      <FeaturedProducts />
    </main>
  );
}
