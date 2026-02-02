import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import { ContactPageClient } from "@/components/organisms/ContactPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Hubungi Kami - Sehat Bahagia Mulia",
    description: "Hubungi Sehat Bahagia Mulia untuk konsultasi kesehatan, informasi produk, atau pertanyaan lainnya. Kami siap melayani Anda.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <ContactPageClient />
            <Footer />
        </main>
    );
}
