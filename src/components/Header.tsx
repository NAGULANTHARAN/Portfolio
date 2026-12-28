import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { resumeConfig } from '../config/assetsConfig';
import { COPY, DevSectionId, Lang, PERSONAL_CONFIG, PageRoute } from '../data/portfolioData';

type EditorNavItem = 'work' | 'studio' | 'services' | 'journey';
type DevNavItem = 'work' | 'about' | 'journey' | 'contact';

const EDITOR_COLORS: Record<EditorNavItem, string> = {
  work: '#DE4818',
  studio: '#07BCB4',
  services: '#DE4818',
  journey: '#07BCB4',
};

const DEV_COLORS: Record<DevNavItem, string> = {
  about: '#F1501B',
  journey: '#F1501B',
  work: '#F1501B',
  contact: '#F1501B',
};

const CIRCLE_SIZE = 31;

function isEditorPrimary(route: PageRoute): route is EditorNavItem {
  return route === 'work' || route === 'studio' || route === 'services' || route === 'journey';
}

function mapDevActiveToNav(sec: DevSectionId): DevNavItem | null {
  if (sec === 'work' || sec === 'tech-stack') return 'work';
  if (sec === 'about') return 'about';
  if (sec === 'journey') return 'journey';
  if (sec === 'contact') return 'contact';
  return null;
}

interface HeaderProps {
  lang: Lang;
  // Video Editor routing
  editorRoute: PageRoute;
  onEditorNavigate: (route: PageRoute) => void;
  // Developer scroll section routing
  devActiveSection: DevSectionId;
  onDevNavigate: (section: DevSectionId) => void;
  onLangChange: (lang: Lang) => void;
}

export function Header({
  lang,
  editorRoute,
  onEditorNavigate,
  devActiveSection,
  onDevNavigate,
  onLangChange,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [color, setColor] = useState('#F1501B');
  const [cvNotice, setCvNotice] = useState<string | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const circleRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const targetXRef = useRef(0);
  const currentXRef = useRef(0);
  const velocityRef = useRef(0);
  const scaleRef = useRef(0.6);
  const targetScaleRef = useRef(0.6);
  const rafRef = useRef<number | null>(null);

  const isEditor = lang === 'es';
  const activeDevNav = mapDevActiveToNav(devActiveSection);

  const syncTargetToItem = useCallback((key: string) => {
    const el = itemRefs.current[key];
    if (!el) return false;
    targetXRef.current = el.offsetLeft + el.offsetWidth / 2 - CIRCLE_SIZE / 2;
    return true;
  }, []);

  useEffect(() => {
    const stiffness = 0.18;
    const damping = 0.72;

    const tick = () => {
      const dx = targetXRef.current - currentXRef.current;
      velocityRef.current = (velocityRef.current + dx * stiffness) * damping;
      currentXRef.current += velocityRef.current;
      scaleRef.current += (targetScaleRef.current - scaleRef.current) * 0.22;

      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(${currentXRef.current}px, -50%, 0) scale(${scaleRef.current})`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (hoveredKey) {
      const c = isEditor
        ? EDITOR_COLORS[hoveredKey as EditorNavItem] ?? '#07BCB4'
        : DEV_COLORS[hoveredKey as DevNavItem] ?? '#F1501B';
      setColor(c);
      setVisible(true);
      targetScaleRef.current = 1;
      return;
    }

    if (isEditor) {
      if (isEditorPrimary(editorRoute)) {
        syncTargetToItem(editorRoute);
        setColor(EDITOR_COLORS[editorRoute]);
        setVisible(true);
        targetScaleRef.current = 1;
      } else {
        setVisible(false);
        targetScaleRef.current = 0.6;
      }
    } else if (activeDevNav) {
      syncTargetToItem(activeDevNav);
      setColor(DEV_COLORS[activeDevNav]);
      setVisible(true);
      targetScaleRef.current = 1;
    } else {
      setVisible(false);
      targetScaleRef.current = 0.6;
    }
  }, [hoveredKey, isEditor, editorRoute, activeDevNav, syncTargetToItem]);

  useEffect(() => {
    const onResize = () => {
      const target = hoveredKey ?? (isEditor ? (isEditorPrimary(editorRoute) ? editorRoute : null) : activeDevNav);
      if (target) syncTargetToItem(target);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [hoveredKey, isEditor, editorRoute, activeDevNav, syncTargetToItem]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePointerMove = (key: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!navRef.current) return;
    const navRect = navRef.current.getBoundingClientRect();
    const x = e.clientX - navRect.left - CIRCLE_SIZE / 2;

    if (!visible) {
      currentXRef.current = x;
      velocityRef.current = 0;
    }

    targetXRef.current = x;
    if (hoveredKey !== key) {
      setHoveredKey(key);
      const c = isEditor
        ? EDITOR_COLORS[key as EditorNavItem] ?? '#07BCB4'
        : DEV_COLORS[key as DevNavItem] ?? '#F1501B';
      setColor(c);
    }
    setVisible(true);
    targetScaleRef.current = 1;
  };

  const handleDownloadCv = async () => {
    if (!resumeConfig.enabled || !resumeConfig.fileUrl) {
      setCvNotice('CV will be available soon.');
      window.setTimeout(() => setCvNotice(null), 2800);
      return;
    }

    try {
      const res = await fetch(resumeConfig.fileUrl, { method: 'HEAD' });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!res.ok || contentType.includes('text/html')) {
        setCvNotice('CV will be available soon.');
        window.setTimeout(() => setCvNotice(null), 2800);
        return;
      }
      const link = document.createElement('a');
      link.href = resumeConfig.fileUrl;
      link.download = resumeConfig.fileName;
      if (resumeConfig.fileType) link.type = resumeConfig.fileType;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setCvNotice('CV will be available soon.');
      window.setTimeout(() => setCvNotice(null), 2800);
    }
  };

  const handleLogoClick = () => {
    setMenuOpen(false);
    setHoveredKey(null);
    if (isEditor) {
      onEditorNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onDevNavigate('home');
    }
  };

  const handleItemClick = (key: string) => {
    setMenuOpen(false);
    setHoveredKey(null);
    if (isEditor) {
      onEditorNavigate(key as PageRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onDevNavigate(key as DevSectionId);
    }
  };

  const navEntries: Array<{ key: string; label: string }> = isEditor
    ? [
        { key: 'work', label: COPY.es.nav.work },
        { key: 'studio', label: COPY.es.nav.studio },
        { key: 'services', label: COPY.es.nav.services },
        { key: 'journey', label: COPY.es.nav.journey },
      ]
    : [
        { key: 'about', label: 'About' },
        { key: 'journey', label: 'Journey' },
        { key: 'work', label: 'Work' },
        { key: 'contact', label: 'Contact' },
      ];

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <button
          type="button"
          className="wordmark"
          onClick={handleLogoClick}
          aria-label={isEditor ? 'Portfolio Home' : 'NGULANTHARAN.G Portfolio Home'}
        >
          <img
            key={lang}
            src={isEditor ? '/logo-es.png' : '/logo-en.png'}
            alt={isEditor ? 'Video Editor Logo' : 'NGULANTHARAN.G Developer Logo'}
            className="brand-logo"
          />
        </button>

        <nav
          ref={navRef}
          className="nav-links"
          aria-label="Primary"
          onPointerLeave={() => setHoveredKey(null)}
        >
          {navEntries.map((item) => {
            const isActive = isEditor ? editorRoute === item.key : activeDevNav === item.key;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  itemRefs.current[item.key] = el;
                }}
                type="button"
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                onPointerEnter={(e) => handlePointerMove(item.key, e)}
                onPointerMove={(e) => handlePointerMove(item.key, e)}
                onFocus={() => {
                  syncTargetToItem(item.key);
                  setHoveredKey(item.key);
                }}
                onBlur={() => setHoveredKey(null)}
                onClick={() => handleItemClick(item.key)}
              >
                {item.label}
              </button>
            );
          })}

          <span
            ref={circleRef}
            className="nav-indicator"
            aria-hidden="true"
            style={{
              opacity: visible ? 1 : 0,
              backgroundColor: color,
            }}
          />
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Portfolio Mode">
            <span
              className={`lang-active-bg ${isEditor ? 'is-es' : ''}`}
              aria-hidden="true"
            />
            <button
              type="button"
              className="lang-emoji-btn"
              onClick={() => {
                setHoveredKey(null);
                onLangChange('en');
              }}
              aria-label="Developer Portfolio"
              aria-pressed={!isEditor}
              title="Developer Portfolio"
            >
              <img src="/emoji-en.png" alt="Developer Portfolio" className="lang-emoji-img" />
            </button>

            <button
              type="button"
              className="lang-emoji-btn"
              onClick={() => {
                setHoveredKey(null);
                onLangChange('es');
              }}
              aria-label="Video Editor Portfolio"
              aria-pressed={isEditor}
              title="Video Editor Portfolio"
            >
              <img src="/emoji-es.png" alt="Video Editor Portfolio" className="lang-emoji-img" />
            </button>
          </div>

          {isEditor ? (
            <a href={PERSONAL_CONFIG.mailto} className="btn btn-ink">
              {COPY.es.nav.cta}
            </a>
          ) : (
            <div className="nav-cv-wrap">
              <button
                type="button"
                className="nav-cv-btn"
                onClick={handleDownloadCv}
                aria-label="Download CV"
                title="Download CV"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </button>
              <span className="nav-cv-tooltip" role="tooltip">
                Download CV
              </span>
              {cvNotice && (
                <div className="nav-cv-notice" role="status" aria-live="polite">
                  {cvNotice}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu-drawer">
          {navEntries.map((item) => {
            const isActive = isEditor ? editorRoute === item.key : activeDevNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleItemClick(item.key)}
                className="mobile-nav-link"
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="mobile-nav-dot"
                    style={{ backgroundColor: isEditor ? '#07BCB4' : '#F1501B' }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
