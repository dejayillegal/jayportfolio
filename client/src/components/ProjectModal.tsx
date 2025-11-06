import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SkillBadge from "./SkillBadge";
import React from 'react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    summary: string;
    bullets: string[];
    stack: string[];
    image: string;
  } | null;
}

export default React.memo(function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!project) return null;

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    // Cleanup event listener to prevent memory leaks
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50"
            onClick={onClose}
            data-testid="modal-backdrop"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-8 md:inset-16 lg:inset-24 z-50 overflow-hidden"
          >
            <div className="w-full h-full bg-card border border-primary/30 rounded-lg shadow-neon-strong overflow-y-auto">
              <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-primary/20 p-4 sm:p-6 flex items-center justify-between z-10">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary">
                  {project.title}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="flex-shrink-0"
                  data-testid="button-close-modal"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                <div className="aspect-video w-full rounded-md overflow-hidden mb-6 border border-primary/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="mb-6">
                  <h3 className="font-display font-semibold text-xl mb-3 text-foreground">
                    Overview
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="font-display font-semibold text-xl mb-3 text-foreground">
                    Key Contributions
                  </h3>
                  <ul className="space-y-2">
                    {project.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                        <span className="text-muted-foreground">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-xl mb-3 text-foreground">
                    Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <SkillBadge key={tech} skill={tech} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});