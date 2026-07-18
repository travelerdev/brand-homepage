import BrandDirection from "../components/BrandDirection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProductsBento from "../components/ProductsBento";
import StatusStrip from "../components/StatusStrip";
import Studio from "../components/Studio";
import Team from "../components/Team";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <StatusStrip />
      <ProductsBento />
      <Studio />
      <Team />
      <BrandDirection />
      <Footer />
    </div>
  );
}
