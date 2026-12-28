import { useEffect } from 'react';
import { JournalArticle, JourneyMilestone, ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartProject: () => void;
}

export function ProjectModal({ project, onClose, onStartProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className="eyebrow" style={{ color: project.accent }}>
          {project.category} · {project.year}
        </span>

        <h2 className="modal-hand-title">{project.title}</h2>

        <div className="modal-summary-banner">
          <p>{project.summary}</p>
        </div>

        <div className="modal-body-sections">
          <div className="modal-info-box">
            <h3 className="modal-subhead">Project Timeline</h3>
            <p style={{ fontSize: '14px', fontWeight: 600 }}>
              {project.startDate} – {project.endDate}
            </p>
            <p style={{ fontSize: '13px', opacity: 0.78 }}>{project.durationNote}</p>
          </div>

          <div>
            <h3 className="modal-subhead">Key Features</h3>
            <ul className="modal-feature-list">
              {project.features.map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="modal-subhead">Technologies</h3>
            <div className="modal-tags-wrap">
              {project.deliverables.map((d) => (
                <span key={d} className="post-tag">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-actions-row">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal"
            >
              GitHub Repository ↗
            </a>
          )}
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => {
              onClose();
              onStartProject();
            }}
          >
            Get in Touch →
          </button>
        </div>
      </div>
    </div>
  );
}

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="post-meta" style={{ marginBottom: '14px' }}>
          <span className="post-tag">{article.category}</span>
          <span>{article.author}</span>
          <span>·</span>
          <span>{article.date}</span>
        </div>

        <h2 className="modal-hand-title">{article.title}</h2>

        <div className="modal-paragraphs">
          {article.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {article.website && (
          <div style={{ marginTop: '20px' }}>
            <a href={article.website} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Visit Website ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

interface JourneyModalProps {
  milestone: JourneyMilestone | null;
  onClose: () => void;
}

export function JourneyModal({ milestone, onClose }: JourneyModalProps) {
  useEffect(() => {
    if (!milestone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [milestone, onClose]);

  if (!milestone) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="modal-meta-row">
          <span className="post-tag">{milestone.category}</span>
          <span>{milestone.duration}</span>
        </div>

        <h2 className="modal-hand-title">{milestone.role}</h2>
        <p className="modal-org-subtitle">
          {milestone.organization}
          {milestone.location ? ` · ${milestone.location}` : ''}
        </p>

        {milestone.verifiedRecord && (
          <div className="modal-info-box" style={{ marginBottom: '16px' }}>
            <h3 className="modal-subhead">Verified Service Record</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.55 }}>
              <strong>Designation:</strong> {milestone.verifiedRecord.designation} ·{' '}
              <strong>Joined:</strong> {milestone.verifiedRecord.joined} ·{' '}
              <strong>Relieved:</strong> {milestone.verifiedRecord.left}
            </p>
          </div>
        )}

        <div className="modal-paragraphs">
          {milestone.details.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div style={{ marginTop: '22px' }}>
          <h3 className="modal-subhead">Skills &amp; Focus</h3>
          <div className="modal-tags-wrap">
            {milestone.skills.map((skill) => (
              <span key={skill} className="post-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {(milestone.website || milestone.documentUrl) && (
          <div style={{ marginTop: '22px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {milestone.documentUrl && (
              <a
                href={milestone.documentUrl}
                download={milestone.documentFileName || 'Episode-Technologies-Experience-Letter.pdf'}
                type="application/pdf"
                className="btn btn-teal"
              >
                {milestone.documentLabel || 'Experience Letter (PDF)'} ↓
              </a>
            )}
            {milestone.website && (
              <a
                href={milestone.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                Visit {milestone.website.replace(/^https?:\/\/(www\.)?/, '')} ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
