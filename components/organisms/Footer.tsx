import { Text } from "../atoms/Text";
import { siteContent } from "@/lib/constants/content";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import Link from "next/link";

export function Footer() {
    const navLinks = [
        { label: siteContent.nav.home, href: "/" },
        { label: siteContent.nav.about, href: "/tentang-kami" },
        { label: siteContent.nav.services, href: "/#layanan" },
    ];

    const socialLinks = [
        { icon: Facebook, href: siteContent.footer.social.facebook, label: "Facebook" },
        { icon: Instagram, href: siteContent.footer.social.instagram, label: "Instagram" },
        { icon: MessageCircle, href: siteContent.footer.social.whatsapp, label: "WhatsApp" },
    ];

    return (
        <footer className="bg-[var(--text)] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-[var(--accent)] rounded-lg flex items-center justify-center">
                                <span className="text-[var(--primary)] font-bold text-xl">A</span>
                            </div>
                            <div>
                                <div className="font-bold text-lg">{siteContent.siteName}</div>
                                <div className="text-sm text-gray-400">{siteContent.tagline}</div>
                            </div>
                        </div>
                        <Text size="sm" color="white" className="opacity-75 mb-4">
                            {siteContent.footer.description}
                        </Text>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <Text size="base" weight="semibold" color="white" className="mb-4">
                            Navigasi
                        </Text>
                        <ul className="space-y-2">
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <Text size="base" weight="semibold" color="white" className="mb-4">
                            Kontak
                        </Text>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>{siteContent.contact.phone}</li>
                            <li>{siteContent.contact.email}</li>
                            <li className="leading-relaxed">{siteContent.contact.address}</li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-gray-700">
                    <Text size="sm" color="white" align="center" className="opacity-75">
                        {siteContent.footer.copyright}
                    </Text>
                </div>
            </div>
        </footer>
    );
}
