import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { JOURNEY_MILESTONES, JourneyMilestone, Lang } from '../data/portfolioData';
import { HandwrittenHeading } from './HandwrittenHeading';
import { useScrollAnimation } from './ScrollAnimationProvider';

interface JourneyTimelineProps {
  lang: Lang;
  onSelectMilestone: (milestone: JourneyMilestone) => void;
}

interface MilestoneAnchor {
  dotLeft: number;
  dotTop: number;
  docY: number;
  contentSide: 'left' | 'right';
  clearancePx: number;
  ready: boolean;
}

function renderMilestoneSketch(id: string, accent: string) {
  if (id.includes('diploma')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="6" stroke="#192C50" strokeWidth="1.9" />
        <path
          d="M18 4v4M18 28v4M4 18h4M28 18h4M8.1 8.1l2.8 2.8M25.1 25.1l2.8 2.8M27.9 8.1l-2.8 2.8M10.9 25.1l-2.8 2.8"
          stroke={accent}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id.includes('btech')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M4 15 L18 8 L32 15 L18 22 Z"
          stroke="#192C50"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M10 18.5 V25.5 C10 27.8, 26 27.8, 26 25.5 V18.5"
          stroke="#192C50"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path d="M30 16 V25" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  if (id.includes('episode')) {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M13 11 L6 18 L13 25 M23 11 L30 18 L23 25"
          stroke="#192C50"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20 8 L16 28" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="6" y="7" width="24" height="16" rx="2.5" stroke="#192C50" strokeWidth="1.9" />
      <path d="M4 26.5 H32" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M13 13 L10 15.5 L13 18 M23 13 L26 15.5 L23 18"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Journey Timeline anchored directly to the existing global orange SVG pen path.
 * No secondary SVG timeline path is created here; every orange milestone dot is
 * sampled from ScrollAnimationProvider's shared global ink path.
 */
export function JourneyTimeline({ lang, onSelectMilestone }: JourneyTimelineProps) {
  const scrollCtx = useScrollAnimation();
  const containerRef = scrollCtx?.containerRef;
  const pathVersion = scrollCtx?.pathVersion ?? 0;
  const getPointOnPathAtY = scrollCtx?.getPointOnPathAtY;
  const subscribePathY = scrollCtx?.subscribePathY;

  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);
  const anchorsRef = useRef<MilestoneAnchor[]>([]);
  const [anchors, setAnchors] = useState<MilestoneAnchor[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const accent = '#F1501B';

  const measureAgainstGlobalPath = useCallback(() => {
    const rootEl = containerRef?.current;
    if (!rootEl || !getPointOnPathAtY) return;

    const rootRect = rootEl.getBoundingClientRect();
    const compact = window.innerWidth < 820;
    setIsMobile(compact);

    const nextAnchors: MilestoneAnchor[] = JOURNEY_MILESTONES.map((_, idx) => {
      const rowEl = rowRefs.current[idx];
      if (!rowEl) {
        return {
          dotLeft: 0,
          dotTop: 28,
          docY: 0,
          contentSide: idx % 2 === 0 ? 'right' : 'left',
          clearancePx: 36,
          ready: false,
        };
      }

      const rowRect = rowEl.getBoundingClientRect();
      const rowTopInRoot = rowRect.top - rootRect.top;
      const rowLeftInRoot = rowRect.left - rootRect.left;
      const targetDocY = rowTopInRoot + Math.min(34, Math.max(22, rowRect.height * 0.22));

      const pt = getPointOnPathAtY(targetDocY);
      if (!pt) {
        return {
          dotLeft: rowRect.width * 0.5,
          dotTop: 30,
          docY: targetDocY,
          contentSide: idx % 2 === 0 ? 'right' : 'left',
          clearancePx: 36,
          ready: false,
        };
      }

      const dotLeft = pt.x - rowLeftInRoot;
      const dotTop = pt.y - rowTopInRoot;

      // Alternate milestones cleanly Right -> Left -> Right -> Left along the orange path
      const contentSide: 'left' | 'right' = idx % 2 === 0 ? 'right' : 'left';

      // Guarantee clear breathing gap from the actual orange line dot
      const clearancePx =
        contentSide === 'right'
          ? Math.max(24, dotLeft + 34)
          : Math.max(24, rowRect.width - dotLeft + 34);

      return {
        dotLeft,
        dotTop,
        docY: pt.y,
        contentSide,
        clearancePx,
        ready: true,
      };
    });

    anchorsRef.current = nextAnchors;
    setAnchors(nextAnchors);
  }, [containerRef, getPointOnPathAtY]);

  useLayoutEffect(() => {
    measureAgainstGlobalPath();
    const raf = requestAnimationFrame(measureAgainstGlobalPath);
    const t1 = window.setTimeout(measureAgainstGlobalPath, 220);
    const t2 = window.setTimeout(measureAgainstGlobalPath, 750);

    const onResize = () => measureAgainstGlobalPath();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', onResize);
    };
  }, [measureAgainstGlobalPath, pathVersion]);

  // Subscribe strictly to scroll-driven global pen progress; only re-render when discrete reveal count changes
  useEffect(() => {
    if (!subscribePathY) return;
    return subscribePathY((y) => {
      const list = anchorsRef.current;
      let count = 0;
      for (let i = 0; i < list.length; i++) {
        if (!list[i].ready || y >= list[i].docY - 24) {
          count = i + 1;
        } else {
          break;
        }
      }
      setRevealedCount((prev) => (prev === count ? prev : count));
    });
  }, [subscribePathY]);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section
      id="journey"
      className="notebook-section journey-notebook-section"
      data-pen-anchor="journey"
      data-pen-side="right"
      aria-labelledby="journey-heading"
    >
      <HandwrittenHeading
        id="journey-heading"
        eyebrow="02 · Roadmap"
        title="How It All Started"
        lang={lang}
      />

      <div className="journey-flow-stage">
        <ol className="journey-flow-list">
          {JOURNEY_MILESTONES.map((item, idx) => {
            const anchor = anchors[idx];
            const revealed =
              prefersReduced ||
              isMobile ||
              !anchor?.ready ||
              idx < revealedCount;

            const side = isMobile
              ? 'right'
              : anchor?.contentSide ?? (idx % 2 === 0 ? 'right' : 'left');

            const rowPaddingStyle =
              !isMobile && anchor?.ready
                ? side === 'right'
                  ? { paddingLeft: `${anchor.clearancePx}px` }
                  : { paddingRight: `${anchor.clearancePx}px` }
                : undefined;

            return (
              <li
                key={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`journey-flow-row side-${side} ${revealed ? 'is-revealed' : ''}`}
                style={rowPaddingStyle}
              >
                {/* Single orange ink dot anchored directly on the existing global orange path */}
                {anchor?.ready && !isMobile && (
                  <span
                    className={`journey-orange-dot ${revealed ? 'is-revealed' : ''}`}
                    style={{
                      left: `${anchor.dotLeft}px`,
                      top: `${anchor.dotTop}px`,
                    }}
                    aria-hidden="true"
                  />
                )}

                <div
                  role="button"
                  tabIndex={0}
                  className="roadmap-note roadmap-milestone-interactive"
                  onClick={() => onSelectMilestone(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMilestone(item);
                    }
                  }}
                >
                  <div className="roadmap-note-head">
                    <span className="roadmap-sketch-icon">
                      {renderMilestoneSketch(item.id, accent)}
                    </span>
                    <span className="roadmap-year-hand" style={{ color: accent }}>
                      {item.duration}
                    </span>
                    <span className="roadmap-cat-label">· {item.category}</span>
                  </div>

                  <div className="roadmap-role-wrap">
                    <h3 className="roadmap-role">{item.role}</h3>
                    <svg
                      className="roadmap-role-underline-svg"
                      viewBox="0 0 240 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 2 8 Q 120 2, 238 7"
                        stroke={accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="roadmap-org-line">
                    <span className="roadmap-org">{item.organization}</span>
                    {item.location && <span className="roadmap-loc">· {item.location}</span>}
                    {item.website && (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="roadmap-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.website.replace(/^https?:\/\/(www\.)?/, '')} ↗
                      </a>
                    )}
                  </div>

                  <p className="roadmap-desc">{item.shortDescription}</p>

                  <div className="roadmap-skills-row">
                    {item.skills.map((skill) => (
                      <span key={skill} className="roadmap-skill-item">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {item.documentUrl && (
                    <div className="roadmap-doc-row">
                      <a
                        href={item.documentUrl}
                        download={
                          item.documentFileName || 'Episode-Technologies-Experience-Letter.pdf'
                        }
                        type="application/pdf"
                        className="roadmap-doc-btn"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Download ${item.documentLabel || 'Experience Letter PDF'}`}
                      >
                        <svg
                          className="roadmap-doc-icon"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <path d="M12 18v-6" />
                          <path d="M9.5 15.5 12 18l2.5-2.5" />
                        </svg>
                        <span>{item.documentLabel || 'Experience Letter (PDF)'} ↓</span>
                      </a>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
