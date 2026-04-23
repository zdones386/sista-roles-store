import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import BundlesSection from "@/components/BundlesSection";
import StorySection from "@/components/StorySection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <ProductsSection />
      <BundlesSection />
      <StorySection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
