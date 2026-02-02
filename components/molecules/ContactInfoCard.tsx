import { type LucideIcon } from "lucide-react";
import { Card } from "./Card";
import { Text } from "../atoms/Text";

export interface ContactInfoCardProps {
    icon: LucideIcon;
    title: string;
    content: string;
    className?: string;
}

export function ContactInfoCard({ icon: Icon, title, content, className }: ContactInfoCardProps) {
    return (
        <Card variant="filled" className={className}>
            <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[var(--primary)] flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                    <Text size="base" weight="semibold" className="mb-2">
                        {title}
                    </Text>
                    <Text size="base" color="muted">
                        {content}
                    </Text>
                </div>
            </div>
        </Card>
    );
}
