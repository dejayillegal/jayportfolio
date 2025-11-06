import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  skill: string;
  variant?: "default" | "outline";
}

export default function SkillBadge({ skill, variant = "outline" }: SkillBadgeProps) {
  return (
    <Badge
      variant={variant}
      className="px-3 py-1 border-primary/30 text-xs font-medium"
      data-testid={`badge-skill-${skill.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {skill}
    </Badge>
  );
}
