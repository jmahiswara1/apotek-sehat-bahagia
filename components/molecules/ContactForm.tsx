"use client";

import { useState, type FormEvent } from "react";
import { Button } from "../atoms/Button";
import { Text } from "../atoms/Text";
import { Send } from "lucide-react";

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            (e.target as HTMLFormElement).reset();
        }, 3000);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--text)] mb-2">
                        Nama Lengkap *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[var(--primary)] focus:outline-none transition-colors bg-white"
                        placeholder="Masukkan nama Anda"
                    />
                </div>

                {/* Phone */}
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[var(--text)] mb-2">
                        Nomor Telepon *
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[var(--primary)] focus:outline-none transition-colors bg-white"
                        placeholder="08xx xxxx xxxx"
                    />
                </div>
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--text)] mb-2">
                    Email *
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[var(--primary)] focus:outline-none transition-colors bg-white"
                    placeholder="email@example.com"
                />
            </div>

            {/* Subject */}
            <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--text)] mb-2">
                    Subjek *
                </label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[var(--primary)] focus:outline-none transition-colors bg-white"
                    placeholder="Perihal pesan Anda"
                />
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--text)] mb-2">
                    Pesan *
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[var(--primary)] focus:outline-none transition-colors resize-none bg-white"
                    placeholder="Tulis pesan Anda di sini..."
                />
            </div>

            {/* Submit Button */}
            <div className="flex items-center gap-4">
                <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
                    <Send className="w-5 h-5" />
                    {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                </Button>

                {submitted && (
                    <Text size="base" color="primary" weight="semibold">
                        ✓ Pesan berhasil dikirim!
                    </Text>
                )}
            </div>
        </form>
    );
}
