import { Navbar } from "@/components/organisms/Navbar";
import { HeroSection } from "@/components/organisms/HeroSection";
import { AboutSection } from "@/components/organisms/AboutSection";
import { ServicesSection } from "@/components/organisms/ServicesSection";
import { Footer } from "@/components/organisms/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection preview />
      <ServicesSection />
      <Footer />
    </main>
  );
}
