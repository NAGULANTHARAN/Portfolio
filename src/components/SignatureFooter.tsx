import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { DevSectionId, PERSONAL_CONFIG } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface SignatureFooterProps {
  onNavigateSection: (sectionId: DevSectionId) => void;
}

// Handwritten footer signature strokes spelling NGULANTHARAN.G + finishing flourish
const FOOTER_SIGN_STROKES = [
  // NGUL
  'M 18 62 L 22 22 L 40 62 L 44 22 M 76 28 C 70 18, 54 22, 52 42 C 50 62, 70 64, 78 55 L 78 44 L 66 44 M 88 24 C 87 48, 89 62, 100 62 C 110 62, 112 48, 112 24 M 122 23 L 120 61 L 140 60',
  // ANTHA
  'M 148 61 L 160 22 L 172 61 M 151 46 L 169 46 M 182 61 L 185 23 L 202 61 L 206 23 M 214 24 L 242 24 M 228 24 L 226 61 M 250 23 L 249 61 M 273 23 L 272 61 M 250 42 L 273 42 M 282 61 L 294 22 L 306 61 M 285 46 L 303 46',
  // RAN.G
  'M 316 61 L 317 23 C 334 22, 340 32, 333 40 C 328 44, 320 44, 317 43 L 339 61 M 347 61 L 359 22 L 371 61 M 350 46 L 368 46 M 380 61 L 383 23 L 400 61 L 404 23 M 413 59 A 2 2 0 1 0 417 59 A 2 2 0 1 0 413 59 M 454 28 C 448 18, 428 22, 426 42 C 424 62, 444 65, 454 56 L 455 44 L 442 44 M 455 45 L 454 67 C 454 73, 464 67, 472 62',
  // Finishing flourish underline
  'M 18 78 C 150 72, 320 71, 470 77',
];

export function SignatureFooter({ onNavigateSection }: SignatureFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<SVGPathElement | null>(null);
  const thanksUnderlineRef = useRef<SVGPathElement | null>(null);
  const signRefs = useRef<Array<SVGPathElement | null>>([]);
  const thanksRef = useRef<HTMLParagraphElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);

  const currentYear = new Date().getFullYear();

  useLayoutEffect(() => {
    const footer = footerRef.current;
    const line = lineRef.current;
    const thanksUnderline = thanksUnderlineRef.current;
    const signPaths = signRefs.current.filter((p): p is SVGPathElement => Boolean(p));
    const thanks = thanksRef.current;
    const support = supportRef.current;
    if (!footer || !line) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allPaths = [line, ...(thanksUnderline ? [thanksUnderline] : []), ...signPaths];

    if (prefersReduced) {
      allPaths.forEach((p) => {
        p.style.strokeDasharray = 'none';
        p.style.strokeDashoffset = '0';
      });
      if (thanks) gsap.set(thanks, { opacity: 1, y: 0 });
      if (support) gsap.set(support, { opacity: 1, y: 0 });
      return;
    }

    allPaths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    if (thanks) gsap.set(thanks, { opacity: 0, y: 12 });
    if (support) gsap.set(support, { opacity: 0, y: 10 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 90%',
          end: 'bottom bottom',
          scrub: 0.35,
        },
      });

      tl.to(line, { strokeDashoffset: 0, duration: 0.4, ease: 'none' });
      if (thanks) {
        tl.to(thanks, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.12');
      }
      if (thanksUnderline) {
        tl.to(thanksUnderline, { strokeDashoffset: 0, duration: 0.3, ease: 'none' });
      }
      if (support) {
        tl.to(support, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.1');
      }
      signPaths.forEach((p) => {
        tl.to(p, { strokeDashoffset: 0, duration: 0.45, ease: 'none' });
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  const navLinks: Array<{ id: DevSectionId; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer
      ref={footerRef}
      className="signature-footer"
      data-pen-anchor="footer"
    >
      <svg
        className="footer-ink-rule"
        viewBox="0 0 1160 22"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={lineRef}
          d="M 8 12 Q 320 6, 620 12 T 1152 10"
          stroke="#192C50"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="footer-closing-stage">
        <div className="footer-thanks-wrap">
          <p ref={thanksRef} className="footer-thanks-hand">
            Thank you for stopping by.
          </p>
          <svg
            className="footer-thanks-underline"
            viewBox="0 0 320 12"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={thanksUnderlineRef}
              d="M 4 8 Q 160 2, 316 7"
              stroke="#F1501B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p ref={supportRef} className="footer-support-line">
          Every great idea begins with a conversation.
        </p>

        <div className="footer-sign-row">
          <svg
            className="footer-signature-svg"
            viewBox="0 0 490 92"
            fill="none"
            role="img"
            aria-label="Signature of NGULANTHARAN.G"
          >
            {FOOTER_SIGN_STROKES.map((d, idx) => (
              <path
                key={idx}
                ref={(el) => {
                  signRefs.current[idx] = el;
                }}
                d={d}
                stroke={idx === FOOTER_SIGN_STROKES.length - 1 ? '#F1501B' : '#192C50'}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="footer-notebook-grid">
        <div className="footer-brand-block">
          <img
            src="/logo-en.png"
            alt="NGULANTHARAN.G Developer Logo"
            className="footer-logo-img"
          />
          <p className="footer-role-note">
            {PERSONAL_CONFIG.fullName} · {PERSONAL_CONFIG.title}.
          </p>
        </div>

        <div>
          <div className="footer-col-heading">Navigation</div>
          <ul className="footer-link-list">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer-col-heading">Contact</div>
          <ul className="footer-link-list">
            <li>
              <a href={PERSONAL_CONFIG.mailto}>{PERSONAL_CONFIG.email}</a>
            </li>
            <li className="footer-muted">{PERSONAL_CONFIG.location}</li>
          </ul>
        </div>

        <div>
          <div className="footer-col-heading">Social</div>
          <ul className="footer-link-list">
            {PERSONAL_CONFIG.social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-copyright-bar">
        <span>
          © {PERSONAL_CONFIG.originalName} · 2005–{currentYear}. All Rights Reserved.
        </span>
        <button
          type="button"
          className="footer-top-link"
          onClick={() => onNavigateSection('home')}
          aria-label="Back to top"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
