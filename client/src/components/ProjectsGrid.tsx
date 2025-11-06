import { motion } from "framer-motion";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import cueRoomImg from "@assets/generated_images/The_Cue_Room_dashboard_7e5f7a58.png";
import dotslashImg from "@assets/generated_images/Dotslash_Records_platform_9fd61057.png";
import embeddedImg from "@assets/generated_images/Embedded_test_management_1408187a.png";

const projects = [
  {
    id: "cue-room",
    title: "The Cue Room (2025)",
    summary: "AI-driven creative ecosystem for musicians and artists.",
    bullets: [
      "Built a responsive dashboard with advanced UI/UX",
      "Integrated AI modules: Cover Art, EPK generation, Meme Engine",
      "Implemented real-time collaboration features for artists",
      "Optimized performance for handling large media files"
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "AI/ML", "WebSockets"],
    image: cueRoomImg
  },
  {
    id: "dotslash",
    title: "Dotslash Records",
    summary: "Label platform with music player, gig listings, and artist spotlight autoscroll.",
    bullets: [
      "Developed modular music player with playlist management",
      "Integrated Stripe for payment processing",
      "Created auto-scroll spotlight feature for featured artists",
      "Built responsive event calendar with gig listings"
    ],
    stack: ["React", "Node.js", "Stripe", "MongoDB", "Express"],
    image: dotslashImg
  },
  {
    id: "embedded",
    title: "Embedded Test Management",
    summary: "Enterprise platform for embedded & IoT testing — CI/CD test runner and analytics.",
    bullets: [
      "Designed automated test runner with centralized logging",
      "Integrated CI/CD pipeline with Jenkins and GitLab",
      "Built real-time analytics dashboards with Grafana",
      "Implemented device fleet management system"
    ],
    stack: ["Python", "Docker", "Grafana", "Jenkins", "PostgreSQL", "Redis"],
    image: embeddedImg
  }
];

export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-primary">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of recent work showcasing scalable architectures, innovative solutions, and technical excellence.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </section>
  );
}
