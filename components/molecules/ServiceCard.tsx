import { type LucideIcon } from "lucide-react";
import { Card } from "./Card";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { Icon } from "../atoms/Icon";

export interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    className?: string;
}

export function ServiceCard({ icon, title, description, className }: ServiceCardProps) {
    return (
        <Card variant="default" className={className}>
            <div className="flex flex-col items-start gap-4">
                <div className="p-3 rounded-lg bg-[var(--secondary)]">
                    <Icon icon={icon} size="lg" color="primary" />
                </div>
                <div className="space-y-2">
                    <Heading level="h4" className="text-xl">
                        {title}
                    </Heading>
                    <Text size="base" color="muted">
                        {description}
                    </Text>
                </div>
            </div>
        </Card>
    );
}
