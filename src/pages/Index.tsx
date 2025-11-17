import Header from "@/components/Header";
import CategoryGrid from "@/components/CategoryGrid";
import RecentProducts from "@/components/RecentProducts";
import SafetyTips from "@/components/SafetyTips";
import BottomNav from "@/components/BottomNav";
import SellButton from "@/components/SellButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName="Ednah" />
      
      <main className="container max-w-7xl mx-auto">
        <CategoryGrid />
        <RecentProducts />
        <SafetyTips />
      </main>

      <SellButton />
      <BottomNav />
    </div>
  );
};

export default Index;
