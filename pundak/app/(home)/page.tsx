import ArticleSection from "@/components/ArticleSection";
import Banner from "@/components/Banner";
import FAQSection from "@/components/FAQSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import QualityStrip from "@/components/QualityStrip";
import StoreInfo from "@/components/StoreInfo";
import Stories from "@/components/Stories";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Banner />
      <StoreInfo />
      <FeaturedProducts />
      <Stories />
      <ArticleSection />
      <FAQSection />
      <QualityStrip />
    </main>
  );
}
