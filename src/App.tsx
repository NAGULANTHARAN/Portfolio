import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EditorAboutSection } from './components/EditorAboutSection';
import { EditorFooter } from './components/EditorFooter';
import { Header } from './components/Header';
import { HeroSignature } from './components/HeroSignature';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ArticleModal, JourneyModal, ProjectModal } from './components/Modals';
import { PaperBackground } from './components/PaperBackground';
import { ProjectsOrbit } from './components/ProjectsOrbit';
import { ScrollAnimationProvider } from './components/ScrollAnimationProvider';
import { SelectedWork } from './components/SelectedWork';
import { SignatureFooter } from './components/SignatureFooter';
import { SkyDial } from './components/SkyDial';
import { Subpages } from './components/Subpages';
import { TechStackSection } from './components/TechStackSection';
import {
  COPY,
  DevSectionId,
  EDITOR_JOURNAL,
  EDITOR_PROJECTS,
  EDITOR_SERVICES,
  JournalArticle,
  JourneyMilestone,
  Lang,
  PERSONAL_CONFIG,
  PageRoute,
  ProjectItem,
} from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const DEV_SECTIONS: DevSectionId[] = [
  'home',
  'about',
  'journey',
  'work',
  'tech-stack',
  'contact',
];

const PORTFOLIO_MODE_STORAGE_KEY = 'portfolioMode';

function getInitialPortfolioMode(): Lang {
  try {
    const saved = window.localStorage.getItem(PORTFOLIO_MODE_STORAGE_KEY);
    return saved === 'video-editor' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

export function App() {
  // Initialize synchronously from localStorage ('developer' default, 'video-editor' when saved)
  const [lang, setLang] = useState<Lang>(() => getInitialPortfolioMode());
  const [editorRoute, setEditorRoute] = useState<PageRoute>('home');
  const [devActiveSection, setDevActiveSection] = useState<DevSectionId>('home');

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<JourneyMilestone | null>(null);

  const lockSpyUntilRef = useRef<number>(0);

  // Sync mode attribute & CSS accent, persist portfolioMode, and clean up animations on switch
  const handleLangChange = useCallback((nextLang: Lang) => {
    if (nextLang === lang) return;

    ScrollTrigger.getAll().forEach((st) => st.kill());
    document.documentElement.classList.remove('pen-cursor-active');
    document.querySelectorAll('.rv-in').forEach((el) => el.classList.remove('rv-in'));

    setSelectedProject(null);
    setSelectedArticle(null);
    setSelectedMilestone(null);

    try {
      window.localStorage.setItem(
        PORTFOLIO_MODE_STORAGE_KEY,
        nextLang === 'es' ? 'video-editor' : 'developer'
      );
    } catch {
      // Ignore storage failures cleanly
    }

    if (nextLang === 'es') {
      setEditorRoute('home');
    } else {
      setDevActiveSection('home');
    }

    setLang(nextLang);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [lang]);

  useEffect(() => {
    const accent = lang === 'es' ? '#07BCB4' : '#F1501B';
    document.documentElement.dataset.mode = lang;
    document.documentElement.style.setProperty('--theme-accent', accent);
    document.documentElement.style.setProperty('--accent', accent);
    try {
      window.localStorage.setItem(
        PORTFOLIO_MODE_STORAGE_KEY,
        lang === 'es' ? 'video-editor' : 'developer'
      );
    } catch {
      // Ignore storage failures cleanly
    }
  }, [lang]);

  // Video Editor scroll reveal (.rv) observer (isolated to Video Editor mode)
  useEffect(() => {
    if (lang !== 'es') return;
    const els = Array.from(document.querySelectorAll('.rv'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rv-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => {
      el.classList.remove('rv-in');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [lang, editorRoute]);

  const scrollToDevSection = useCallback((sectionId: DevSectionId) => {
    setDevActiveSection(sectionId);
    lockSpyUntilRef.current = Date.now() + 750;

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Developer Mode scroll-spy
  useEffect(() => {
    if (lang !== 'en') return;

    const onScroll = () => {
      if (Date.now() < lockSpyUntilRef.current) return;

      const y = window.scrollY;
      if (y < 80) {
        setDevActiveSection('home');
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 72) {
        setDevActiveSection('contact');
        return;
      }

      const focalY = 150;
      let bestId: DevSectionId = 'home';
      let bestDist = Infinity;

      for (const id of DEV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 96 && rect.top < window.innerHeight * 0.75) {
          const dist = Math.abs(rect.top - focalY);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = id;
          }
        }
      }

      setDevActiveSection(bestId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lang]);

  const goEditor = (r: PageRoute) => {
    setEditorRoute(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ScrollAnimationProvider enabled={lang === 'en'}>
      {lang === 'en' && <PaperBackground />}

      <Header
        lang={lang}
        editorRoute={editorRoute}
        onEditorNavigate={setEditorRoute}
        devActiveSection={devActiveSection}
        onDevNavigate={scrollToDevSection}
        onLangChange={handleLangChange}
      />

      {lang === 'en' ? (
        /* ==========================================
           DEVELOPER PORTFOLIO (DEFAULT · HANDWRITTEN PEN)
           ========================================== */
        <>
          <main className="notebook-main">
            {/* 1. Hero — Handwritten Name */}
            <HeroSignature onNavigateSection={scrollToDevSection} />

            {/* 2. About Me */}
            <AboutSection lang="en" />

            {/* 3. My Journey */}
            <JourneyTimeline lang="en" onSelectMilestone={setSelectedMilestone} />

            {/* 4. Works — Original Horizontal Rotating Carousel */}
            <SelectedWork onSelectProject={setSelectedProject} />

            {/* 5. My Developer Toolkit */}
            <TechStackSection lang="en" />

            {/* 6. Contact */}
            <ContactSection lang="en" />
          </main>

          {/* 7. Footer */}
          <SignatureFooter onNavigateSection={scrollToDevSection} />
        </>
      ) : (
        /* ==========================================
           VIDEO EDITOR PORTFOLIO (ORIGINAL RESTORED)
           ========================================== */
        <>
          <main className="page-shell">
            {editorRoute === 'home' ? (
              <>
                <section className="hero">
                  <div className="hero-kicker-row">
                    <span className="hero-kicker">{COPY.es.name}</span>
                  </div>

                  <h1 className="hero-headline-wrap">
                    <SkyDial />
                    <span className="hero-title-main">{COPY.es.headline}</span>
                  </h1>

                  <p className="hero-subtitle">{COPY.es.subtitle}</p>

                  <div className="meta-row">
                    <dl className="meta-list">
                      {COPY.es.hero.meta.map((m) => (
                        <div key={m.dt} className="meta-item">
                          <dt>{m.dt}</dt>
                          <dd>{m.dd}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="hero-intro">
                      <div className="hero-actions">
                        <button type="button" className="btn btn-ink" onClick={() => goEditor('work')}>
                          {COPY.es.hero.ctaWork}
                        </button>
                        <a href={PERSONAL_CONFIG.mailto} className="text-link">
                          Hire Me <span>→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </section>

                <section id="work-section" className="work-panel panel">
                  <div className="panel-header-row rv">
                    <h2 className="panel-title">{COPY.es.work.title}</h2>
                    <button type="button" className="btn btn-outline-light" onClick={() => goEditor('work')}>
                      {COPY.es.work.viewAll}
                    </button>
                  </div>

                  <ProjectsOrbit
                    projects={EDITOR_PROJECTS}
                    lang="es"
                    onSelectProject={setSelectedProject}
                  />

                  <div className="team-section rv">
                    <h2 className="team-title">{COPY.es.work.teamTitle}</h2>
                    <p className="team-desc">{COPY.es.work.teamDesc}</p>
                    <ul className="services-pills">
                      <li>
                        <span className="service-pill">{PERSONAL_CONFIG.academic.degree}</span>
                      </li>
                      <li>
                        <span className="service-pill">{PERSONAL_CONFIG.academic.department}</span>
                      </li>
                      <li>
                        <span className="service-pill">{PERSONAL_CONFIG.academic.college}</span>
                      </li>
                      <li>
                        <span className="service-pill">Class of {PERSONAL_CONFIG.academic.graduationYear}</span>
                      </li>
                    </ul>
                    <button type="button" className="btn btn-stone" onClick={() => goEditor('journey')}>
                      {COPY.es.work.howWeWork}
                    </button>
                  </div>
                </section>

                <EditorAboutSection onNavigate={goEditor} />

                <section className="journal-notes-section">
                  <div className="journal-notes-panel rv">
                    <div className="journal-notes-head">
                      <h2 className="journal-notes-title">Journey</h2>
                      <button type="button" className="btn btn-ink journal-all-btn" onClick={() => goEditor('journey')}>
                        ALL MILESTONES
                      </button>
                    </div>

                    <div className="journal-notes-grid">
                      {EDITOR_JOURNAL.slice(0, 2).map((article, idx) => (
                        <article
                          key={article.id}
                          className="journal-note-card"
                          onClick={() => setSelectedArticle(article)}
                        >
                          <div className={`journal-note-thumb thumb-variant-${idx % 2}`}>
                            <span className="thumb-badge">{article.date}</span>
                            <div className="thumb-graphic">
                              {idx === 0 ? (
                                <div className="thumb-type-lockup">
                                  <span>ENGINEERING</span>
                                  <span className="thumb-italic">foundation.</span>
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
                            <span className="journal-note-author">{article.author}</span>
                          </div>

                          <h3 className="journal-note-heading">{article.title}</h3>
                          <p className="journal-note-excerpt">{article.excerpt}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                <section className="cta-banner rv">
                  <h2>{COPY.es.cta.title}</h2>
                  <a href={PERSONAL_CONFIG.mailto} className="btn btn-ink cta-banner-btn">
                    {COPY.es.cta.button}
                  </a>
                </section>
              </>
            ) : (
              <Subpages
                route={editorRoute}
                lang="es"
                projects={EDITOR_PROJECTS}
                services={EDITOR_SERVICES}
                onSelectProject={setSelectedProject}
                onSelectArticle={setSelectedArticle}
                onNavigate={goEditor}
              />
            )}
          </main>

          <EditorFooter onNavigate={goEditor} />
        </>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartProject={() => {
          setSelectedProject(null);
          if (lang === 'es') {
            goEditor('contact');
          } else {
            scrollToDevSection('contact');
          }
        }}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <JourneyModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
      />
    </ScrollAnimationProvider>
  );
}

export default App;
