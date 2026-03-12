import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import WelcomeSection from "@/components/WelcomeSection";
import OrderOnlineSection from "@/components/OrderOnlineSection";
import MenuHighlights from "@/components/MenuHighlights";
import StoreInfo from "@/components/StoreInfo";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[60px]">
        <HeroBanner />
        <WelcomeSection />
        <OrderOnlineSection />
        <MenuHighlights />
        <StoreInfo />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
