import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { Lang } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HandwrittenHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  lang: Lang;
  align?: 'left' | 'center';
  decoration?: 'underline' | 'circle';
}

export function HandwrittenHeading({
  id,
  eyebrow,
  title,
  lang,
  align = 'left',
  decoration = 'underline',
}: HandwrittenHeadingProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const strokeRef = useRef<SVGPathElement | null>(null);
  const accent = lang === 'es' ? '#07BCB4' : '#F1501B';

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const stroke = strokeRef.current;
    if (!wrap || !stroke) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const len = stroke.getTotalLength();

    if (prefersReduced || len <= 1) {
      stroke.style.strokeDasharray = 'none';
      stroke.style.strokeDashoffset = '0';
      return;
    }

    stroke.style.strokeDasharray = `${len}`;
    stroke.style.strokeDashoffset = `${len}`;

    const ctx = gsap.context(() => {
      gsap.to(stroke, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 84%',
          end: 'top 52%',
          scrub: 0.4,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [lang, title]);

  return (
    <div ref={wrapRef} className={`hw-heading-wrap align-${align}`}>
      {eyebrow && (
        <span className="hw-eyebrow" style={{ color: accent }}>
          {eyebrow}
        </span>
      )}
      <div className="hw-title-box">
        <h2 id={id} className="hw-heading-text">
          {title}
        </h2>

        {decoration === 'underline' ? (
          <svg
            className="hw-underline-svg"
            viewBox="0 0 260 22"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={strokeRef}
              d="M 4 14 Q 68 6, 134 12 T 256 9"
              stroke={accent}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            className="hw-circle-svg"
            viewBox="0 0 300 84"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={strokeRef}
              d="M 18 44 C 14 14, 96 6, 158 8 C 236 10, 288 22, 286 44 C 284 68, 212 78, 144 76 C 64 74, 10 62, 24 36"
              stroke={accent}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
