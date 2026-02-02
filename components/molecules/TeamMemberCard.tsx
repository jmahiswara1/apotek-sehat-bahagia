import { Card } from "./Card";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

export interface TeamMemberCardProps {
    name: string;
    role: string;
    bio: string;
    imageUrl?: string;
    className?: string;
}

export function TeamMemberCard({
    name,
    role,
    bio,
    imageUrl,
    className,
}: TeamMemberCardProps) {
    return (
        <Card variant="default" className={className}>
            <div className="flex flex-col gap-4">
                {/* Photo */}
                <div className="w-full aspect-square rounded-lg bg-[var(--secondary)] flex items-center justify-center overflow-hidden">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="text-6xl font-bold text-[var(--primary)]">
                            {name.charAt(0)}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                    <Heading level="h4" className="text-xl">
                        {name}
                    </Heading>
                    <Text size="sm" color="primary" weight="semibold">
                        {role}
                    </Text>
                    <Text size="sm" color="muted">
                        {bio}
                    </Text>
                </div>
            </div>
        </Card>
    );
}
