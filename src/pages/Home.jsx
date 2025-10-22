import HeroSection from "../component/HeroSection";
import NewsSection from "../component/NewsSection";
import QuickServices from "../component/QuickServices";

const Home = () => {
  return (
    <div className="space-y-12">
      <HeroSection />
      <QuickServices />
      <NewsSection />
    </div>
  );
};

export default Home;
