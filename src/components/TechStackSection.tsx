import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { Lang } from '../data/portfolioData';
import { TECH_GROUPS } from '../data/techStackData';
import { HandwrittenHeading } from './HandwrittenHeading';

gsap.registerPlugin(ScrollTrigger);

interface TechStackSectionProps {
  lang: Lang;
}

export function TechStackSection({ lang }: TechStackSectionProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const accent = lang === 'es' ? '#07BCB4' : '#F1501B';

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const underlines = Array.from(wrap.querySelectorAll<SVGPathElement>('.toolkit-cat-underline-path'));
    const groups = Array.from(wrap.querySelectorAll<HTMLElement>('.toolkit-group-block'));

    if (prefersReduced) {
      underlines.forEach((s) => {
        s.style.strokeDasharray = 'none';
        s.style.strokeDashoffset = '0';
      });
      groups.forEach((g) => gsap.set(g, { opacity: 1, y: 0 }));
      return;
    }

    underlines.forEach((s) => {
      const len = s.getTotalLength();
      s.style.strokeDasharray = `${len}`;
      s.style.strokeDashoffset = `${len}`;
    });

    const ctx = gsap.context(() => {
      groups.forEach((group) => {
        const line = group.querySelector<SVGPathElement>('.toolkit-cat-underline-path');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        tl.fromTo(
          group,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
        );
        if (line) {
          tl.to(line, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' }, '-=0.22');
        }
      });
    }, wrap);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="tech-stack"
      className="notebook-section toolkit-notebook-section"
      data-pen-anchor="tech-stack"
      data-pen-side="left"
      aria-labelledby="tech-stack-heading"
    >
      <HandwrittenHeading
        id="tech-stack-heading"
        eyebrow="04 · Toolkit"
        title="My Developer Toolkit"
        lang={lang}
      />

      <div ref={wrapRef} className="toolkit-uniform-list">
        {TECH_GROUPS.map((group) => (
          <div key={group.id} className="toolkit-group-block">
            <div className="toolkit-cat-heading-wrap">
              <h3 className="toolkit-cat-heading">{group.title}</h3>
              <svg
                className="toolkit-cat-underline-svg"
                viewBox="0 0 220 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="toolkit-cat-underline-path"
                  d="M 2 8 Q 110 2, 218 8"
                  stroke={accent}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <ul className="toolkit-watermark-grid">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="toolkit-item toolkit-wm-item"
                  data-pen-interactive="toolkit"
                  style={{ ['--brand-color' as string]: item.color }}
                >
                  {/* Large low-opacity technology logo watermark behind handwritten name */}
                  <span className="toolkit-wm-logo" aria-hidden="true">
                    {item.icon}
                  </span>

                  {/* Subtle temporary ink circle ring revealed on hover */}
                  <svg
                    className="toolkit-hover-circle"
                    viewBox="0 0 120 70"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 10 38 C 6 14, 38 6, 62 7 C 96 8, 114 18, 112 36 C 110 56, 82 64, 52 62 C 20 60, 12 52, 12 34"
                      stroke={accent}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>

                  <span className="toolkit-item-name">{item.name}</span>

                  <svg
                    className="toolkit-hover-underline"
                    viewBox="0 0 120 10"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 7 Q 60 2, 118 6"
                      stroke={accent}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
