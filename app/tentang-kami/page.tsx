import { Navbar } from "@/components/organisms/Navbar";
import { HeroSection } from "@/components/organisms/HeroSection";
import { AboutSection } from "@/components/organisms/AboutSection";
import { TrustSection } from "@/components/organisms/TrustSection";
import { ServicesSection } from "@/components/organisms/ServicesSection";
import { GallerySection } from "@/components/organisms/GallerySection";
import { TestimonialsSection } from "@/components/organisms/TestimonialsSection";
import { TeamSection } from "@/components/organisms/TeamSection";
import { FAQSection } from "@/components/organisms/FAQSection";
import { ContactCTASection } from "@/components/organisms/ContactCTASection";
import { Footer } from "@/components/organisms/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tentang Kami - Sehat Bahagia Mulia",
    description: "Sehat Bahagia Mulia telah melayani masyarakat Indonesia selama lebih dari 15 tahun dengan dedikasi penuh terhadap kesehatan dan kesejahteraan keluarga Anda.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <HeroSection />
            <AboutSection />
            <TrustSection />
            <ServicesSection />
            <GallerySection />
            <TestimonialsSection />
            <TeamSection />
            <FAQSection />
            <ContactCTASection />
            <Footer />
        </main>
    );
}
