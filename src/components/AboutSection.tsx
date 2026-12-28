import { Lang, PERSONAL_CONFIG } from '../data/portfolioData';
import { HandwrittenHeading } from './HandwrittenHeading';
import { SectionReveal } from './SectionReveal';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const accent = '#F1501B';
  const highlights = [
    'Curious by nature.',
    'Developer by profession.',
    'Learning through building.',
    'Turning ideas into reality.',
  ];

  return (
    <section
      id="about"
      className="notebook-section about-notebook-section"
      data-pen-anchor="about"
      aria-labelledby="about-heading"
    >
      <HandwrittenHeading
        id="about-heading"
        eyebrow="01 · About Me"
        title="A Little About Me"
        lang={lang}
      />

      <SectionReveal className="about-scrapbook-grid">
        <div className="scrapbook-photo-col">
          <div className="scrapbook-photo-wrap">
            <span className="scrapbook-tape tape-top-left" aria-hidden="true" />
            <span className="scrapbook-tape tape-bottom-right" aria-hidden="true" />

            <img
              src={PERSONAL_CONFIG.aboutPortraitUrl}
              alt={`${PERSONAL_CONFIG.fullName} portrait`}
              loading="lazy"
              className="scrapbook-photo-img"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.fallbackApplied) {
                  img.dataset.fallbackApplied = '1';
                  img.src = PERSONAL_CONFIG.portraitUrl;
                }
              }}
            />

            <svg
              className="scrapbook-outline-svg"
              viewBox="0 0 340 420"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 10 14 C 110 8, 226 10, 330 14 C 334 140, 332 280, 328 408 C 224 412, 114 410, 12 406 C 8 278, 8 148, 10 14 Z"
                stroke="#192C50"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="8 5"
              />
            </svg>

            <div className="scrapbook-annotation ann-top-right" style={{ color: accent }}>
              <span>That&apos;s me!</span>
              <svg width="48" height="32" viewBox="0 0 54 36" fill="none" aria-hidden="true">
                <path
                  d="M 48 6 C 32 8, 18 16, 8 28 M 16 27 L 6 30 L 8 19"
                  stroke={accent}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="about-margin-note note-bottom-left" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                <path
                  d="M11 10L5 16l6 6M21 10l6 6-6 6M18 7l-4 18"
                  stroke="#192C50"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>code &amp; craft</span>
            </div>
          </div>

          <ul className="about-highlights-strip" aria-label="Personal Highlights">
            {highlights.map((note) => (
              <li key={note} className="about-highlight-note">
                <span className="about-highlight-dot" aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="scrapbook-text-col">
          <div className="about-bio-stack">
            <p className="about-hand-bio">
              I&apos;m <strong>{PERSONAL_CONFIG.fullName}</strong>, a {PERSONAL_CONFIG.title} with a passion for creating meaningful digital experiences.
            </p>
            <p className="about-hand-paragraph">
              I enjoy turning ideas into functional websites and applications, combining thoughtful design with practical development. My interests include building responsive interfaces, developing backend systems, integrating APIs, and exploring new technologies.
            </p>
            <p className="about-hand-paragraph">
              I believe in continuous learning, creative problem-solving, and improving with every project I build.
            </p>
          </div>

          <dl className="notebook-facts-list">
            <div className="notebook-fact-row">
              <dt>Name</dt>
              <dd>{PERSONAL_CONFIG.fullName}</dd>
            </div>
            <div className="notebook-fact-row">
              <dt>Role</dt>
              <dd>{PERSONAL_CONFIG.title}</dd>
            </div>
            <div className="notebook-fact-row">
              <dt>Education</dt>
              <dd>
                {PERSONAL_CONFIG.academic.degree} · {PERSONAL_CONFIG.academic.college} (
                {PERSONAL_CONFIG.academic.graduationYear})
              </dd>
            </div>
            <div className="notebook-fact-row">
              <dt>Location</dt>
              <dd>{PERSONAL_CONFIG.location}</dd>
            </div>
          </dl>

          <div className="about-doodle-row" aria-hidden="true">
            <svg width="110" height="22" viewBox="0 0 110 22" fill="none">
              <path
                d="M 4 14 Q 32 4, 62 12 T 106 10"
                stroke={accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="about-doodle-caption">always building, always learning</span>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
