import SkillBadge from "../SkillBadge";

export default function SkillBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <SkillBadge skill="React" />
      <SkillBadge skill="TypeScript" />
      <SkillBadge skill="Node.js" />
      <SkillBadge skill="PostgreSQL" />
      <SkillBadge skill="Docker" />
    </div>
  );
}
