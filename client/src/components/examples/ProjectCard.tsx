import ProjectCard from "../ProjectCard";
import cueRoomImg from "@assets/generated_images/The_Cue_Room_dashboard_7e5f7a58.png";

export default function ProjectCardExample() {
  return (
    <div className="p-4 max-w-md">
      <ProjectCard
        id="cue-room"
        title="The Cue Room (2025)"
        summary="AI-driven creative ecosystem for musicians and artists with advanced UI/UX and AI modules."
        stack={["React", "TypeScript", "Node.js", "PostgreSQL"]}
        image={cueRoomImg}
        onClick={() => console.log("Project clicked")}
      />
    </div>
  );
}
