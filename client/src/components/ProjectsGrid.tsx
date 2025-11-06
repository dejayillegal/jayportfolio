import { motion } from "framer-motion";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import cueRoomImg from "@assets/generated_images/The_Cue_Room_dashboard_7e5f7a58.png";
import jobFinderImg from "@assets/generated_images/JobFinder_Pro_dashboard_05aa1cc4.png";
import voidlineImg from "@assets/generated_images/C/No_Voidline_audio_mastering_71a147a3.png";

const projects = [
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
    image: cueRoomImg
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
    image: jobFinderImg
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
    image: voidlineImg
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
