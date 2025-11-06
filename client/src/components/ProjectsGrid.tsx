import { motion } from "framer-motion";
import React, { useState, useCallback } from "react"; // Import React and useCallback
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

// Define the type for a project
type Project = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  stack: string[];
  image: string;
};

const projects: Project[] = [
  {
    id: "thecueroom",
    title: "thecueRoom",
    summary: "AI-driven creative ecosystem for musicians and artists with comprehensive dashboard and AI modules.",
    bullets: [
      "Built responsive dashboard with advanced UI/UX for music creators",
      "Integrated AI modules: Cover Art generation, EPK creation, Meme Engine",
      "Implemented trending threads and community features",
      "Developed comprehensive QA test infrastructure with 20+ test types",
      "Created real-time collaboration tools for artists"
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "AI/ML", "Next.js", "Playwright"],
    image: "/images/thecueroom-thumb.png"
  },
  {
    id: "jobfinder-pro",
    title: "JobFinder Pro",
    summary: "Advanced job finding platform with AI-powered matching, resume parsing, and multi-source job aggregation.",
    bullets: [
      "Built intelligent job matching with TF-IDF and embeddings algorithms",
      "Implemented web scraping with Playwright respecting robots.txt",
      "Created RSS feed aggregation for multiple job sources",
      "Developed GDPR-compliant resume parsing and storage",
      "Integrated advanced deduplication with fuzzy matching",
      "Built CI/CD pipelines for multi-platform deployment"
    ],
    stack: ["FastAPI", "Python", "React", "PostgreSQL", "Celery", "Playwright", "Docker", "Kubernetes"],
    image: "/images/jobfinderpro-thumb.png"
  },
  {
    id: "cnovoidline",
    title: "C/No Voidline",
    summary: "Professional AI audio mastering console with terminal aesthetic, real-time analysis, and advanced visualizers.",
    bullets: [
      "Developed AI-powered audio analysis with real-time LUFS, dBTP, LRA metrics",
      "Built custom AudioWorklets for advanced stereo and spatial effects",
      "Created four visualizers: WaveDNA, Stereo Field Radar, Phase Lock Grid, Noise Floor Tracker",
      "Implemented four terminal themes with dynamic color schemes",
      "Built preset management system with import/export functionality",
      "Designed professional export formats for Club, Streaming, Vinyl, Radio"
    ],
    stack: ["TypeScript", "Web Audio API", "React", "Canvas API", "AudioWorklet", "GitHub Pages"],
    image: "/images/cno-voidline-thumb.png"
  }
];

// Use React.memo for functional component optimization
const ProjectsGrid = React.memo(function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // Memoize the handleProjectClick function
  const handleProjectClick = useCallback((project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true); // Open the modal when a project is clicked
  }, []);

  // Memoize the handleCloseModal function
  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    setIsModalOpen(false); // Close the modal and reset selectedProject
  }, []);

  return (
    <section id="projects" className="py-24 bg-bg">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl text-white mb-4">
            System Topology • Projects
          </h2>
          <p className="text-grayText text-lg max-w-3xl">
            High-impact solutions built with precision-crafted architectures and resilient pipelines.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              // Pass the project object and the memoized handler
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      </div>

      {/* Pass the selectedProject and memoized handler to ProjectModal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </section>
  );
});

export default ProjectsGrid;