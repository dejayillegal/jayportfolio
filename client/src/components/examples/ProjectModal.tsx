import { useState } from "react";
import ProjectModal from "../ProjectModal";
import { Button } from "@/components/ui/button";
import cueRoomImg from "@assets/generated_images/The_Cue_Room_dashboard_7e5f7a58.png";

export default function ProjectModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const project = {
    title: "The Cue Room (2025)",
    summary: "AI-driven creative ecosystem for musicians and artists.",
    bullets: [
      "Built a responsive dashboard with advanced UI/UX",
      "Integrated AI modules: Cover Art, EPK generation, Meme Engine",
      "Stack: React, TypeScript, Node.js, PostgreSQL"
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "AI/ML"],
    image: cueRoomImg
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Project Modal
      </Button>
      <ProjectModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        project={project}
      />
    </div>
  );
}
