"use client";

import { type HTMLAttributes, type ReactNode } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva(
    "rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01]",
    {
        variants: {
            variant: {
                default: "bg-white border border-gray-200 shadow-sm hover:shadow-md",
                elevated: "bg-white shadow-lg hover:shadow-xl",
                filled: "bg-[var(--secondary)] border-none",
                outline: "bg-transparent border-2 border-[var(--primary)]",
            },
            padding: {
                none: "p-0",
                sm: "p-4",
                md: "p-6",
                lg: "p-8",
            },
        },
        defaultVariants: {
            variant: "default",
            padding: "md",
        },
    }
);

export interface CardProps
    extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
    children: ReactNode;
}

export function Card({
    className,
    variant,
    padding,
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(cardVariants({ variant, padding, className }))}
            {...props}
        >
            {children}
        </div>
    );
}
