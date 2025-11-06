import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SkillBadge from "./SkillBadge";
import React from "react";

interface ProjectCardProps {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  onClick: () => void;
}

export default React.memo(function ProjectCard({ title, summary, stack, image, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative bg-black-violet/60 backdrop-blur-sm rounded-2xl border border-bright-violet/10 overflow-hidden hover:border-neon-lime/40 transition-all duration-300 hover:shadow-neon-lime">
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-neon-lime/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

        <div className="relative aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black-violet via-black-violet/70 to-transparent" />

          {/* Overlay gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-lime/0 via-neon-lime/5 to-bright-violet/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="font-display font-bold text-2xl text-white group-hover:text-neon-lime transition-colors">
              {title}
            </h3>
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neon-lime/10 border border-neon-lime/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:scale-110">
              <ArrowUpRight className="w-5 h-5 text-neon-lime" />
            </div>
          </div>

          <p className="text-grayish-blue text-sm mb-5 line-clamp-2 leading-relaxed">
            {summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {stack.slice(0, 4).map((tech) => (
              <SkillBadge key={tech} skill={tech} />
            ))}
            {stack.length > 4 && (
              <span className="text-neon-lime/60 text-xs font-medium px-3 py-1 rounded-full bg-neon-lime/5 border border-neon-lime/10">
                +{stack.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});