import { Lang, ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  lang: Lang;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, lang, onSelect }: ProjectCardProps) {
  const category = lang === 'es' ? project.categoryEs : project.category;
  const summary = lang === 'es' ? project.summaryEs : project.summary;

  return (
    <article className="work-card rv" onClick={() => onSelect(project)}>
      <div className="work-thumb" style={{ background: project.bgGradient }}>
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div style={{ padding: '28px', color: '#f6f5f1', height: '100%', display: 'flex', alignItems: 'flex-end' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px' }}>{project.title}</span>
          </div>
        )}
      </div>
      <div className="work-card-meta">
        <h3 className="work-card-title">{project.title}</h3>
        <span className="work-card-tag">{category}</span>
      </div>
      <p className="work-card-desc">{summary}</p>
    </article>
  );
}
