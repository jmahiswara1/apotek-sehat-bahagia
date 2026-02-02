"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { ServiceCard } from "../molecules/ServiceCard";
import { siteContent } from "@/lib/constants/content";
import { Pill, Stethoscope, Heart } from "lucide-react";

const serviceIcons = [Stethoscope, Pill, Heart];

export function ServicesSection() {
    return (
        <section id="layanan" className="py-20 bg-[var(--secondary)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Heading level="h2" align="center">
                        {siteContent.services.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.services.subtitle}
                    </Text>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {siteContent.services.items.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ServiceCard
                                icon={serviceIcons[index]}
                                title={service.title}
                                description={service.description}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
