import { useState } from 'react';
import {
  EDITOR_JOURNAL,
  JournalArticle,
  Lang,
  PERSONAL_CONFIG,
  PageRoute,
  ProjectItem,
} from '../data/portfolioData';
import { VIDEO_EDITOR_PROFILE } from '../data/videoEditorData';
import { EditorAboutSection } from './EditorAboutSection';
import { ProjectCard } from './ProjectCard';

interface SubpagesProps {
  route: Exclude<PageRoute, 'home'>;
  lang: Lang;
  projects: ProjectItem[];
  services: string[];
  onSelectProject: (p: ProjectItem) => void;
  onSelectArticle: (a: JournalArticle) => void;
  onNavigate: (r: PageRoute) => void;
}

export function Subpages({
  route,
  lang,
  projects,
  services,
  onSelectProject,
  onSelectArticle,
  onNavigate,
}: SubpagesProps) {
  const [filter, setFilter] = useState<string>('ALL');

  if (route === 'work') {
    const categories = ['ALL', ...Array.from(new Set(projects.map((p) => p.category)))];
    const filtered = filter === 'ALL' ? projects : projects.filter((p) => p.category === filter);

    return (
      <>
        <section className="subpage-hero">
          <span className="eyebrow">Editor Showcase</span>
          <h1>Featured Edits &amp; Motion</h1>
          <p>
            Cinematic storytelling, commercial edits, high-retention short-form videos, and DaVinci Resolve color grading.
          </p>
        </section>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className="work-panel panel" style={{ marginBottom: '48px' }}>
          <div className="work-grid">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} lang={lang} onSelect={onSelectProject} />
            ))}
          </div>
        </section>
      </>
    );
  }

  if (route === 'studio') {
    return (
      <>
        <section className="subpage-hero">
          <span className="eyebrow">{VIDEO_EDITOR_PROFILE.fullName} · {VIDEO_EDITOR_PROFILE.role}</span>
          <h1>Crafting visuals that hold attention.</h1>
          <p>
            {VIDEO_EDITOR_PROFILE.tagline}.
          </p>
        </section>

        <EditorAboutSection onNavigate={onNavigate} />
      </>
    );
  }

  if (route === 'services') {
    return (
      <>
        <section className="subpage-hero">
          <span className="eyebrow">Editing Capabilities</span>
          <h1>Post-production suite &amp; visual craft.</h1>
          <p>
            From fast-paced social edits that stop the scroll to cinematic commercial films and complex motion graphics packages.
          </p>
        </section>

        <section className="work-panel panel" style={{ marginBottom: '48px', alignItems: 'flex-start' }}>
          <div className="quotes-grid" style={{ width: '100%' }}>
            {services.map((service, idx) => (
              <div
                key={service}
                style={{
                  border: '1px solid var(--line-light)',
                  borderRadius: 'var(--radius-card)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <span style={{ color: 'var(--theme-accent, var(--teal))', fontSize: '13px', fontWeight: 600 }}>
                  0{idx + 1}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px' }}>{service}</h3>
                <p style={{ color: 'var(--muted-dark)', fontSize: '15px' }}>
                  Engineered for retention, narrative pacing, and maximum emotional engagement.
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-teal"
            style={{ backgroundColor: 'var(--theme-accent, var(--teal))', borderColor: 'var(--theme-accent, var(--teal))' }}
            onClick={() => onNavigate('contact')}
          >
            Start a project ↗
          </button>
        </section>
      </>
    );
  }

  if (route === 'journey') {
    const articles = EDITOR_JOURNAL;
    const journalCategories = ['All', 'Education', 'Experience'];
    const filteredArticles =
      filter === 'ALL' || filter === 'All'
        ? articles
        : articles.filter((a) => a.category === filter);
    const latestArticle = articles[articles.length - 1];

    return (
      <div className="journal-page-wrap">
        <section className="journal-page-hero">
          <h1 className="journal-page-title">
            <span className="jp-black">MY</span>{' '}
            <span className="jp-accent">JOURNEY</span>
          </h1>

          <div className="journal-page-subrow">
            <div className="journal-filter-pills">
              {journalCategories.map((cat) => {
                const isActive = (filter === 'ALL' && cat === 'All') || filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`jp-filter-pill ${isActive ? 'active' : ''}`}
                    onClick={() => setFilter(cat === 'All' ? 'ALL' : cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="journal-page-intro">
              My educational foundation, transition into Information Technology, and professional software development journey.
            </p>
          </div>
        </section>

        {latestArticle && (
          <section className="journal-featured-row rv" onClick={() => onSelectArticle(latestArticle)}>
            <div className="journal-featured-thumb thumb-variant-1">
              <span className="thumb-badge">{latestArticle.date}</span>
              <div className="thumb-orbit-rings" aria-hidden="true">
                <span className="ring r1" />
                <span className="ring r2" />
                <span className="ring r3" />
                <span className="ring-core" />
              </div>
            </div>

            <div className="journal-featured-body">
              <span className="eyebrow" style={{ color: 'var(--teal)' }}>
                LATEST · CURRENTLY WORKING
              </span>
              <div className="journal-note-meta">
                <span className="journal-note-pill">{latestArticle.category}</span>
                <span className="journal-note-author">
                  {latestArticle.date} · {latestArticle.readTime}
                </span>
              </div>
              <h2 className="journal-featured-title">{latestArticle.title}</h2>
              <p className="journal-featured-excerpt">{latestArticle.excerpt}</p>
              <div className="journal-featured-actions">
                <button
                  type="button"
                  className="btn btn-ink"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArticle(latestArticle);
                  }}
                >
                  READ ARTICLE ↗
                </button>
                {latestArticle.website && (
                  <a
                    href={latestArticle.website}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-dark"
                    onClick={(e) => e.stopPropagation()}
                  >
                    WEBSITE ↗
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="journal-all-section">
          <div className="journal-all-head">
            <h2>All articles</h2>
            <span className="journal-all-count">{filteredArticles.length} milestones</span>
          </div>

          <div className="journal-all-grid">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.id}
                className="journal-note-card rv"
                onClick={() => onSelectArticle(article)}
              >
                <div className={`journal-note-thumb thumb-variant-${idx % 2}`}>
                  <span className="thumb-badge">{article.date}</span>
                  <div className="thumb-graphic">
                    {idx % 2 === 0 ? (
                      <div className="thumb-type-lockup">
                        <span>{article.category === 'Education' ? 'EDUCATION' : 'EXPERIENCE'}</span>
                        <span className="thumb-italic">{article.readTime}.</span>
                      </div>
                    ) : (
                      <div className="thumb-orbit-rings" aria-hidden="true">
                        <span className="ring r1" />
                        <span className="ring r2" />
                        <span className="ring r3" />
                        <span className="ring-core" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="journal-note-meta">
                  <span className="journal-note-pill">{article.category}</span>
                  <span className="journal-note-author">
                    {article.date} · {article.readTime}
                  </span>
                </div>

                <h3 className="journal-note-heading">{article.title}</h3>
                <p className="journal-note-excerpt">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <>
      <section className="subpage-hero">
        <span className="eyebrow">Contact Me</span>
        <h1>Let’s Connect.</h1>
        <p>Open to video editing &amp; software collaboration opportunities.</p>
      </section>

      <section className="contact-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', lineHeight: 1.2 }}>
            Direct communication via email.
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.6 }}>
            Reach out directly at{' '}
            <a href={PERSONAL_CONFIG.mailto} style={{ color: 'var(--ink)', textDecoration: 'underline', fontWeight: 600 }}>
              {PERSONAL_CONFIG.email}
            </a>
            .
          </p>
          <a href={PERSONAL_CONFIG.mailto} className="btn btn-ink" style={{ width: 'fit-content' }}>
            Start a project ↗
          </a>
        </div>
      </section>
    </>
  );
}
