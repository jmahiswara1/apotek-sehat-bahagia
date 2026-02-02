import { type LucideIcon } from "lucide-react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const iconVariants = cva("inline-flex items-center justify-center", {
    variants: {
        size: {
            sm: "w-4 h-4",
            md: "w-6 h-6",
            lg: "w-8 h-8",
            xl: "w-12 h-12",
        },
        color: {
            default: "text-[var(--foreground)]",
            primary: "text-[var(--primary)]",
            accent: "text-[var(--accent)]",
            white: "text-white",
            muted: "text-gray-500",
        },
    },
    defaultVariants: {
        size: "md",
        color: "default",
    },
});

export interface IconProps extends VariantProps<typeof iconVariants> {
    icon: LucideIcon;
    className?: string;
}

export function Icon({ icon: IconComponent, size, color, className }: IconProps) {
    return (
        <span className={cn(iconVariants({ size, color, className }))}>
            <IconComponent className="w-full h-full" />
        </span>
    );
}
