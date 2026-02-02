"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Text } from "../atoms/Text";

export interface FAQItemProps {
    question: string;
    answer: string;
    value: string;
}

export function FAQItem({ question, answer, value }: FAQItemProps) {
    return (
        <AccordionPrimitive.Item
            value={value}
            className="border-b border-gray-200 last:border-b-0"
        >
            <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex w-full items-center justify-between py-4 text-left hover:text-[var(--primary)] transition-colors group">
                    <Text size="lg" weight="semibold" className="pr-4">
                        {question}
                    </Text>
                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 text-[var(--primary)]" />
                </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="pb-4 pt-0">
                    <Text size="base" color="muted">
                        {answer}
                    </Text>
                </div>
            </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
    );
}

export const AccordionRoot = AccordionPrimitive.Root;
