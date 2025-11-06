import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import SkillBadge from "./SkillBadge";

interface ProjectCardProps {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  onClick: () => void;
}

export default function ProjectCard({ title, summary, stack, image, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card
        className="group overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-all duration-300 border-primary/20 hover:border-primary/40 hover:shadow-neon"
        onClick={onClick}
        data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </div>

          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <SkillBadge key={tech} skill={tech} />
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
