"use client";

import { motion } from "framer-motion";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { ContactForm } from "@/components/molecules/ContactForm";
import { ContactInfoCard } from "@/components/molecules/ContactInfoCard";
import { siteContent } from "@/lib/constants/content";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function ContactPageClient() {
    const contactInfo = [
        {
            icon: Phone,
            title: "Telepon",
            content: siteContent.contact.phone,
        },
        {
            icon: Mail,
            title: "Email",
            content: siteContent.contact.email,
        },
        {
            icon: MapPin,
            title: "Alamat",
            content: siteContent.contact.address,
        },
        {
            icon: Clock,
            title: "Jam Operasional",
            content: siteContent.contact.hours,
        },
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-to-br from-[var(--secondary)] to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Heading level="h1" align="center" color="primary">
                            Hubungi Kami
                        </Heading>
                        <Text size="lg" color="muted" align="center" className="mt-4">
                            Kami siap membantu Anda dengan pertanyaan, konsultasi kesehatan, atau informasi produk.
                            Jangan ragu untuk menghubungi kami!
                        </Text>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <ContactInfoCard
                                    icon={info.icon}
                                    title={info.title}
                                    content={info.content}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="py-20 bg-[var(--secondary)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-2xl p-8 shadow-lg"
                        >
                            <Heading level="h2" className="mb-2">
                                Kirim Pesan
                            </Heading>
                            <Text size="base" color="muted" className="mb-8">
                                Isi formulir di bawah ini dan kami akan segera menghubungi Anda kembali.
                            </Text>
                            <ContactForm />
                        </motion.div>

                        {/* Map & Additional Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            {/* Map Placeholder */}
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                                <div className="aspect-[4/3] bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center relative">
                                    <MapPin className="w-16 h-16 text-white opacity-50" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white">
                                            <MapPin className="w-12 h-12 mx-auto mb-2" />
                                            <Text size="base" color="white" weight="semibold">
                                                Lokasi Apotek
                                            </Text>
                                            <Text size="sm" color="white" className="opacity-90 mt-1">
                                                {siteContent.contact.address}
                                            </Text>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp CTA */}
                            <a
                                href={siteContent.footer.social.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
                            >
                                <Heading level="h3" className="mb-4">
                                    Ingin Respon Lebih Cepat?
                                </Heading>
                                <Text size="base" color="muted" className="mb-6">
                                    Hubungi kami melalui WhatsApp untuk mendapatkan respon lebih cepat dan konsultasi langsung dengan apoteker kami.
                                </Text>
                                <div className="flex items-center gap-3 text-[var(--primary)] font-semibold">
                                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                                        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </div>
                                    <span>Chat via WhatsApp →</span>
                                </div>
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
