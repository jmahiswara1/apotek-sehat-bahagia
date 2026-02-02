import { type HTMLAttributes } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("leading-relaxed", {
    variants: {
        size: {
            sm: "text-sm",
            base: "text-base",
            lg: "text-lg",
            xl: "text-xl",
        },
        color: {
            default: "text-[var(--foreground)]",
            muted: "text-gray-600",
            white: "text-white",
            primary: "text-[var(--primary)]",
        },
        weight: {
            normal: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
        },
        align: {
            left: "text-left",
            center: "text-center",
            right: "text-right",
        },
    },
    defaultVariants: {
        size: "base",
        color: "default",
        weight: "normal",
        align: "left",
    },
});

export interface TextProps
    extends Omit<HTMLAttributes<HTMLParagraphElement>, "color">,
    VariantProps<typeof textVariants> {
    as?: "p" | "span" | "div";
}

export function Text({
    className,
    size,
    color,
    weight,
    align,
    as: Component = "p",
    children,
    ...props
}: TextProps) {
    return (
        <Component
            className={cn(textVariants({ size, color, weight, align, className }))}
            {...props}
        >
            {children}
        </Component>
    );
}
