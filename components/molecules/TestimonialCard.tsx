import { Card } from "./Card";
import { Text } from "../atoms/Text";
import { Star } from "lucide-react";

export interface TestimonialCardProps {
    quote: string;
    name: string;
    role?: string;
    rating?: number;
    className?: string;
}

export function TestimonialCard({
    quote,
    name,
    role,
    rating = 5,
    className,
}: TestimonialCardProps) {
    return (
        <Card variant="filled" className={className}>
            <div className="flex flex-col gap-4">
                {/* Rating */}
                <div className="flex gap-1">
                    {Array.from({ length: rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[var(--accent)] text-[var(--accent)]" />
                    ))}
                </div>

                {/* Quote */}
                <Text size="base" className="italic">
                    &ldquo;{quote}&rdquo;
                </Text>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-200">
                    <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-bold">
                        {name.charAt(0)}
                    </div>
                    <div>
                        <Text size="base" weight="semibold">
                            {name}
                        </Text>
                        {role && (
                            <Text size="sm" color="muted">
                                {role}
                            </Text>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
}
