import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrendProducts from "./components/TrendProducts";
import FeaturedProducts from "./components/FeaturedBrands";
import DiscountProducts from "./components/DiscountProducts";
import Contact from "./components/Contacts";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div className="bg-gray-900 min-h-screen hover:text-black dark:bg-black dark:text-gray-800">
      <Navbar />
      <HeroSection />
      <TrendProducts />
      <FeaturedProducts />
      <DiscountProducts />
      <Contact />
      <AboutUs />
      <Footer />
    </div>
  );
}
