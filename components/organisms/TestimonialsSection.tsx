"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { TestimonialCard } from "../molecules/TestimonialCard";
import { siteContent } from "@/lib/constants/content";

export function TestimonialsSection() {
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
                        {siteContent.testimonials.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.testimonials.subtitle}
                    </Text>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {siteContent.testimonials.items.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <TestimonialCard
                                quote={testimonial.quote}
                                name={testimonial.name}
                                role={testimonial.role}
                                rating={testimonial.rating}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
