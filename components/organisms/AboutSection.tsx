"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { siteContent } from "@/lib/constants/content";
import { Check } from "lucide-react";

interface AboutSectionProps {
    preview?: boolean;
}

export function AboutSection({ preview = false }: AboutSectionProps) {
    const storyToShow = preview
        ? [siteContent.about.story[0]]
        : siteContent.about.story;

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <Heading level="h2" align="center">
                        {siteContent.about.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.about.subtitle}
                    </Text>
                </motion.div>

                {/* Story Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--secondary)]">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="w-24 h-24 mx-auto mb-4 bg-[var(--primary)] rounded-full flex items-center justify-center">
                                        <span className="text-5xl text-white">💊</span>
                                    </div>
                                    <Text size="base" weight="semibold" color="primary">
                                        Farmasi Profesional
                                    </Text>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {storyToShow.map((paragraph, index) => (
                            <Text key={index} size="lg" className="leading-relaxed">
                                {paragraph}
                            </Text>
                        ))}
                        {preview && (
                            <a
                                href="/tentang-kami"
                                className="inline-block text-[var(--primary)] font-semibold hover:underline"
                            >
                                Baca selengkapnya →
                            </a>
                        )}
                    </motion.div>
                </div>

                {/* Values */}
                {!preview && (
                    <motion.div
                        className="grid md:grid-cols-3 gap-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, staggerChildren: 0.1 }}
                    >
                        {siteContent.about.values.map((value, index) => (
                            <motion.div
                                key={index}
                                className="flex gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                                    <Check className="w-6 h-6 text-[var(--primary)]" />
                                </div>
                                <div>
                                    <Heading level="h4" className="text-xl mb-2">
                                        {value.title}
                                    </Heading>
                                    <Text size="base" color="muted">
                                        {value.description}
                                    </Text>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    );
}
