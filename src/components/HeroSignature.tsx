import gsap from 'gsap';
import { useLayoutEffect, useRef } from 'react';
import { DevSectionId, PERSONAL_CONFIG } from '../data/portfolioData';
import { useScrollAnimation } from './ScrollAnimationProvider';

interface HeroSignatureProps {
  onNavigateSection: (sectionId: DevSectionId) => void;
}

// Handwritten SVG signature stroke paths spelling NGULANTHARAN.G + underline flourish
const SIGNATURE_STROKES = [
  // N
  'M 34 118 C 36 88, 39 58, 42 42 L 74 116 C 77 86, 80 56, 83 42',
  // G
  'M 144 54 C 134 36, 102 42, 98 80 C 94 116, 132 122, 146 104 L 146 84 L 124 84',
  // U
  'M 164 46 C 162 92, 166 118, 186 118 C 204 118, 208 90, 208 46',
  // L
  'M 226 44 C 224 78, 222 102, 222 116 C 236 116, 250 115, 262 114',
  // A
  'M 276 116 C 286 84, 294 54, 300 42 C 308 66, 316 92, 324 116',
  'M 283 88 Q 300 85, 318 86',
  // N
  'M 340 116 L 346 44 L 378 116 L 386 44',
  // T
  'M 400 46 Q 426 43, 452 45',
  'M 426 46 C 424 74, 422 96, 422 116',
  // H
  'M 466 44 L 464 116',
  'M 510 44 L 508 116',
  'M 465 80 Q 488 77, 510 79',
  // A
  'M 526 116 C 536 84, 544 54, 550 42 C 558 66, 566 92, 574 116',
  'M 533 88 Q 550 85, 568 86',
  // R
  'M 590 116 L 592 44 C 624 42, 636 62, 622 76 C 612 84, 598 84, 592 82 L 634 116',
  // A
  'M 650 116 C 660 84, 668 54, 674 42 C 682 66, 690 92, 698 116',
  'M 657 88 Q 674 85, 692 86',
  // N
  'M 714 116 L 720 44 L 752 116 L 760 44',
  // . (dot)
  'M 777 112 A 3.2 3.2 0 1 0 783.4 112 A 3.2 3.2 0 1 0 777 112',
  // G + signature tail
  'M 854 54 C 842 32, 804 40, 800 80 C 796 116, 836 124, 854 106 L 856 84 L 830 84 M 856 86 L 854 126 C 854 136, 872 126, 886 116',
  // Finishing underline stroke
  'M 34 150 C 260 138, 590 136, 884 148',
];

export function HeroSignature({ onNavigateSection }: HeroSignatureProps) {
  const scrollCtx = useScrollAnimation();
  const penRef = scrollCtx?.penRef;
  const notifyHeroSignatureDone = scrollCtx?.notifyHeroSignatureDone;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const strokeRefs = useRef<Array<SVGPathElement | null>>([]);
  const metaGroupRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const pen = penRef?.current ?? null;
    const meta = metaGroupRef.current;
    const paths = strokeRefs.current.filter((p): p is SVGPathElement => Boolean(p));

    if (!svg || paths.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lengths = paths.map((p) => p.getTotalLength());
    let activeTl: gsap.core.Timeline | null = null;

    const showCompletedImmediately = () => {
      completedRef.current = true;
      if (activeTl) {
        activeTl.kill();
        activeTl = null;
      }
      paths.forEach((p) => {
        p.style.strokeDasharray = 'none';
        p.style.strokeDashoffset = '0';
      });
      if (meta) {
        gsap.killTweensOf(meta);
        gsap.set(meta, { opacity: 1, y: 0, clearProps: 'transform' });
        meta.style.opacity = '1';
      }
      notifyHeroSignatureDone?.();
    };

    const enforceHeroVisibleOnReturn = () => {
      if (completedRef.current && window.scrollY <= 40) {
        paths.forEach((p) => {
          p.style.strokeDasharray = 'none';
          p.style.strokeDashoffset = '0';
        });
        if (meta) {
          meta.style.opacity = '1';
          meta.style.transform = 'none';
        }
      }
    };

    if (prefersReduced || completedRef.current || window.scrollY > 36) {
      showCompletedImmediately();
      window.addEventListener('scroll', enforceHeroVisibleOnReturn, { passive: true });
      return () => {
        window.removeEventListener('scroll', enforceHeroVisibleOnReturn);
      };
    }

    paths.forEach((p, idx) => {
      p.style.strokeDasharray = `${lengths[idx]}`;
      p.style.strokeDashoffset = `${lengths[idx]}`;
    });
    if (meta) gsap.set(meta, { opacity: 0, y: 14 });

    const tl = gsap.timeline({
      onComplete: () => {
        showCompletedImmediately();
      },
    });
    activeTl = tl;

    const movePenToPoint = (pathEl: SVGPathElement, dist: number, angleBias = -44) => {
      if (!pen || window.scrollY > 32 || completedRef.current) return;
      const pt = pathEl.getPointAtLength(dist);
      const ctm = pathEl.getScreenCTM();
      if (!ctm) return;
      const viewX = pt.x * ctm.a + ctm.e;
      const viewY = pt.y * ctm.d + ctm.f;

      gsap.set(pen, {
        x: viewX,
        y: viewY,
        rotation: angleBias,
        scale: 1,
        opacity: 1,
      });
    };

    if (pen) {
      const startPt = paths[0].getPointAtLength(0);
      const ctm = paths[0].getScreenCTM();
      if (ctm) {
        const startX = startPt.x * ctm.a + ctm.e;
        const startY = startPt.y * ctm.d + ctm.f;
        tl.fromTo(
          pen,
          { x: startX - 70, y: startY - 70, rotation: -30, opacity: 0 },
          { x: startX, y: startY, rotation: -45, opacity: 1, duration: 0.35, ease: 'power2.out' }
        );
      }
    }

    paths.forEach((pathEl, idx) => {
      const len = lengths[idx];
      const isUnderline = idx === paths.length - 1;
      const duration = isUnderline ? 0.48 : Math.max(0.12, Math.min(0.28, len / 850));
      const proxy = { t: 0 };

      tl.to(proxy, {
        t: 1,
        duration,
        ease: isUnderline ? 'power2.inOut' : 'none',
        onUpdate: () => {
          if (window.scrollY > 32) {
            showCompletedImmediately();
            return;
          }
          const dist = len * proxy.t;
          pathEl.style.strokeDashoffset = `${len - dist}`;
          const wobble = Math.sin(proxy.t * Math.PI * 2) * 5;
          movePenToPoint(pathEl, dist, -46 + wobble);
        },
      });
    });

    if (meta) {
      tl.to(meta, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
      });
    }

    const onEarlyScroll = () => {
      if (window.scrollY > 32 && !completedRef.current) {
        showCompletedImmediately();
      } else {
        enforceHeroVisibleOnReturn();
      }
    };
    window.addEventListener('scroll', onEarlyScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onEarlyScroll);
      if (activeTl) {
        activeTl.kill();
        activeTl = null;
      }
    };
  }, [penRef, notifyHeroSignatureDone]);

  return (
    <section
      id="home"
      className="hero-notebook-section"
      data-pen-anchor="home"
      aria-label="Home"
    >
      <div className="hero-paper-stage hero-centered-stage">
        <h1 className="sr-only">{PERSONAL_CONFIG.fullName}</h1>

        <div className="hero-signature-wrap">
          <svg
            ref={svgRef}
            className="hero-signature-svg"
            viewBox="0 0 920 185"
            fill="none"
            role="img"
            aria-label="Handwritten signature of NGULANTHARAN.G"
          >
            {SIGNATURE_STROKES.map((d, idx) => {
              const isUnderline = idx === SIGNATURE_STROKES.length - 1;
              return (
                <path
                  key={idx}
                  ref={(el) => {
                    strokeRefs.current[idx] = el;
                  }}
                  d={d}
                  stroke={isUnderline ? '#F1501B' : '#192C50'}
                  strokeWidth={isUnderline ? '3.8' : '4.6'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
        </div>

        <div ref={metaGroupRef} className="hero-revealed-meta hero-centered-meta">
          <p className="hero-hand-role">{PERSONAL_CONFIG.title}</p>
          <p className="hero-hand-quote">
            Building modern, responsive websites, scalable web applications, and mobile experiences with clean engineering and thoughtful design.
          </p>

          <div className="hero-hand-actions">
            <button
              type="button"
              className="btn-notebook btn-notebook-ink"
              onClick={() => onNavigateSection('work')}
            >
              See the work
            </button>
            <button
              type="button"
              className="btn-notebook btn-notebook-outline"
              onClick={() => onNavigateSection('contact')}
            >
              Get in Touch
            </button>
          </div>

          <a
            href="#about"
            className="scroll-explore-cue"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('about');
            }}
          >
            <span>Scroll to explore</span>
            <svg width="24" height="32" viewBox="0 0 28 36" fill="none" aria-hidden="true">
              <path
                d="M 14 3 C 15 12, 13 21, 14 31 M 7 24 C 10 27, 12 30, 14 32 C 16 29, 19 26, 22 23"
                stroke="#F1501B"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
