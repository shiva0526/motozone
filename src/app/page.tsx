import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import InventorySection from "@/components/InventorySection";
import SellSection from "@/components/SellSection";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-black overflow-hidden relative">
      <HeroSection />
      <FeatureSection />
      <InventorySection />
      <SellSection />
    </main>
  );
}
