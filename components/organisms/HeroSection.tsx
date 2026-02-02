"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { Button } from "../atoms/Button";
import { siteContent } from "@/lib/constants/content";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Full-screen background image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-banner.jpeg"
                    alt="Apotek Sehat Bahagia"
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 h-full flex flex-col">
                {/* Centered Main Content */}
                <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center max-w-4xl"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Text size="sm" weight="semibold" className="text-white">
                                {siteContent.tagline}
                            </Text>
                        </motion.div>

                        <Heading level="h1" color="white" className="!text-white text-5xl md:text-6xl lg:text-7xl drop-shadow-2xl mb-6">
                            {siteContent.hero.headline}
                        </Heading>

                        <Text size="lg" className="text-white/90 drop-shadow-lg text-lg mb-8">
                            {siteContent.hero.subheadline}
                        </Text>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="primary" size="lg" onClick={() => window.location.href = '/kontak'}>
                                {siteContent.hero.cta}
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => window.location.href = '/tentang-kami'}
                                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                            >
                                {siteContent.hero.ctaSecondary}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
