import { DEVELOPER_PROJECTS, ProjectItem } from '../data/portfolioData';
import { DeveloperProjectsOrbit } from './DeveloperProjectsOrbit';
import { HandwrittenHeading } from './HandwrittenHeading';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  return (
    <section
      id="work"
      className="notebook-section work-notebook-section"
      data-pen-anchor="work"
      aria-labelledby="work-heading"
    >
      <HandwrittenHeading
        id="work-heading"
        eyebrow="03 · Selected Work"
        title="Things I've Built"
        lang="en"
        align="center"
      />

      <DeveloperProjectsOrbit
        projects={DEVELOPER_PROJECTS}
        onSelectProject={onSelectProject}
      />
    </section>
  );
}
