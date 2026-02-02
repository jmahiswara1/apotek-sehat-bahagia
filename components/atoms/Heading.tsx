import { type HTMLAttributes, createElement } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("font-bold leading-tight", {
    variants: {
        level: {
            h1: "text-5xl md:text-6xl mb-4",
            h2: "text-4xl md:text-5xl mb-3",
            h3: "text-3xl md:text-4xl mb-3",
            h4: "text-2xl md:text-3xl mb-2",
        },
        color: {
            default: "text-[var(--text)]",
            primary: "text-[var(--primary)]",
            white: "text-white",
        },
        align: {
            left: "text-left",
            center: "text-center",
            right: "text-right",
        },
    },
    defaultVariants: {
        level: "h2",
        color: "default",
        align: "left",
    },
});

export interface HeadingProps
    extends Omit<HTMLAttributes<HTMLHeadingElement>, "color">,
    VariantProps<typeof headingVariants> {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function Heading({
    className,
    level,
    color,
    align,
    as,
    children,
    ...props
}: HeadingProps) {
    const tag = as || level || "h2";

    return createElement(
        tag,
        {
            className: cn(headingVariants({ level: level || (as as any), color, align, className })),
            ...props,
        },
        children
    );
}
