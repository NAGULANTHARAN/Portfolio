import { PageRoute } from '../data/portfolioData';
import {
  VIDEO_EDITING_TOOLS,
  VIDEO_EDITOR_ABOUT,
  VIDEO_EDITOR_PROFILE,
} from '../data/videoEditorData';

interface EditorAboutSectionProps {
  onNavigate?: (route: PageRoute) => void;
  compact?: boolean;
}

export function EditorAboutSection({ onNavigate, compact = false }: EditorAboutSectionProps) {
  return (
    <section
      id="editor-about"
      className={`editor-about-section rv ${compact ? 'is-compact' : ''}`}
      aria-labelledby="editor-about-title"
    >
      <div className="editor-about-panel">
        <div className="editor-about-grid">
          <div className="editor-about-media">
            <div className="editor-about-frame">
              <img
                src={VIDEO_EDITOR_PROFILE.portraitUrl}
                alt={`${VIDEO_EDITOR_PROFILE.fullName} — ${VIDEO_EDITOR_PROFILE.role}`}
                className="editor-about-portrait"
                loading="lazy"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = '1';
                    img.src = VIDEO_EDITOR_PROFILE.portraitFallbackUrl;
                  }
                }}
              />
              <span className="editor-about-badge">
                {VIDEO_EDITOR_PROFILE.role}
              </span>
            </div>

            <dl className="editor-about-facts">
              <div className="editor-about-fact">
                <dt>Name</dt>
                <dd>{VIDEO_EDITOR_PROFILE.fullName}</dd>
              </div>
              <div className="editor-about-fact">
                <dt>Location</dt>
                <dd>{VIDEO_EDITOR_PROFILE.location}</dd>
              </div>
              <div className="editor-about-fact">
                <dt>Instagram</dt>
                <dd>
                  <a
                    href={VIDEO_EDITOR_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editor-about-inline-link"
                  >
                    {VIDEO_EDITOR_PROFILE.instagramHandle} ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="editor-about-content">
            <span className="eyebrow" style={{ color: '#07bcb4' }}>
              {VIDEO_EDITOR_ABOUT.eyebrow}
            </span>

            <h2 id="editor-about-title" className="editor-about-heading">
              {VIDEO_EDITOR_ABOUT.headline}
            </h2>

            <p className="editor-about-lead">{VIDEO_EDITOR_ABOUT.lead}</p>
            <p className="editor-about-copy">{VIDEO_EDITOR_ABOUT.approach}</p>

            <div className="editor-about-focus">
              <span className="editor-about-sublabel">Creative Focus</span>
              <ul className="editor-about-pills">
                {VIDEO_EDITOR_ABOUT.focusAreas.map((area) => (
                  <li key={area} className="editor-about-pill">
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="editor-about-tools">
              <span className="editor-about-sublabel">Editing Tools</span>
              <ul className="editor-tools-list">
                {VIDEO_EDITING_TOOLS.map((tool) => (
                  <li key={tool.id} className="editor-tool-row">
                    <span className="editor-tool-name">{tool.name}</span>
                    <span className="editor-tool-cat">{tool.category}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="editor-about-actions">
              {onNavigate && (
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() => onNavigate('work')}
                >
                  Explore Featured Edits
                </button>
              )}
              <a href={VIDEO_EDITOR_PROFILE.mailto} className="btn btn-outline-light">
                Start a project ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
