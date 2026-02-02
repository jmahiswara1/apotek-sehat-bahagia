"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { Button } from "../atoms/Button";
import { siteContent } from "@/lib/constants/content";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function ContactCTASection() {
    const contactInfo = [
        { icon: Phone, label: "Telepon", value: siteContent.contact.phone },
        { icon: Mail, label: "Email", value: siteContent.contact.email },
        { icon: MapPin, label: "Alamat", value: siteContent.contact.address },
        { icon: Clock, label: "Jam Buka", value: siteContent.contact.hours },
    ];

    return (
        <section id="kontak" className="py-20 bg-[var(--primary)] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: CTA */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Heading level="h2" color="white">
                            {siteContent.contact.title}
                        </Heading>
                        <Text size="lg" color="white" className="opacity-90">
                            {siteContent.contact.subtitle}
                        </Text>
                        <Button variant="accent" size="lg" onClick={() => window.location.href = '/kontak'}>
                            {siteContent.contact.cta}
                        </Button>
                    </motion.div>

                    {/* Right: Contact Info */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                                    <info.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <Text size="sm" color="white" className="opacity-75 mb-1">
                                        {info.label}
                                    </Text>
                                    <Text size="base" color="white" weight="semibold">
                                        {info.value}
                                    </Text>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
