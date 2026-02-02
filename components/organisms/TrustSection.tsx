"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { siteContent } from "@/lib/constants/content";

export function TrustSection() {
    return (
        <section className="py-16 bg-white border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Heading level="h3" align="center" className="text-2xl">
                        {siteContent.trust.title}
                    </Heading>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                    {siteContent.trust.partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Text size="sm" weight="semibold" color="muted" align="center">
                                {partner}
                            </Text>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
