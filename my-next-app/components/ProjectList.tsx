import ProjectCard from "./ProjectCard";
import type { ProjectCardProps } from "./ProjectCard";

export default function ProjectList({
  projects,
}: {
  projects: ProjectCardProps[];
}) {
  return (
    <section>
      <h1>My Projects</h1>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </section>
  );
}
