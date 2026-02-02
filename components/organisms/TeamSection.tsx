"use client";

import { motion } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { TeamMemberCard } from "../molecules/TeamMemberCard";
import { siteContent } from "@/lib/constants/content";

export function TeamSection() {
    return (
        <section className="py-20 bg-[var(--secondary)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Heading level="h2" align="center">
                        {siteContent.team.title}
                    </Heading>
                    <Text size="lg" color="muted" align="center" className="mt-4">
                        {siteContent.team.subtitle}
                    </Text>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {siteContent.team.members.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <TeamMemberCard
                                name={member.name}
                                role={member.role}
                                bio={member.bio}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
