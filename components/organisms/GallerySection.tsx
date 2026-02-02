"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { siteContent } from "@/lib/constants/content";

export function GallerySection() {
    // Placeholder gallery images
    const galleryItems = [
        { emoji: "🏥", label: "Interior Apotek" },
        { emoji: "💊", label: "Produk Farmasi" },
        { emoji: "👨‍⚕️", label: "Tim Apoteker" },
        { emoji: "🩺", label: "Konsultasi" },
        { emoji: "📦", label: "Stok Lengkap" },
        { emoji: "✨", label: "Fasilitas Modern" },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Heading level="h2" align="center">
                        {siteContent.gallery.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.gallery.subtitle}
                    </Text>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className="relative aspect-square rounded-xl overflow-hidden bg-[var(--secondary)] hover:scale-105 transition-transform duration-300 cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                <div className="text-6xl mb-2">{item.emoji}</div>
                                <Text size="sm" weight="semibold" color="primary" align="center">
                                    {item.label}
                                </Text>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
