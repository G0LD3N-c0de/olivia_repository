import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function ProjectList() {
  return (
    <section className="project-list">
      {projects.map((project) => (
        // {...project} passes every field in the object as a prop
        <ProjectCard key={project.slug} {...project} />
      ))}
    </section>
  );
}