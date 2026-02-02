"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { FAQItem, AccordionRoot } from "../molecules/FAQItem";
import { siteContent } from "@/lib/constants/content";

export function FAQSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Heading level="h2" align="center">
                        {siteContent.faq.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.faq.subtitle}
                    </Text>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl border border-gray-200 p-6"
                >
                    <AccordionRoot type="single" collapsible className="w-full">
                        {siteContent.faq.items.map((faq, index) => (
                            <FAQItem
                                key={index}
                                value={`item-${index}`}
                                question={faq.question}
                                answer={faq.answer}
                            />
                        ))}
                    </AccordionRoot>
                </motion.div>
            </div>
        </section>
    );
}
