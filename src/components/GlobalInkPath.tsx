import { forwardRef } from 'react';

interface GlobalInkPathProps {
  pathD: string;
  svgWidth: number;
  svgHeight: number;
}

/**
 * Document-relative SVG ink path enclosed in an `inset: 0; overflow: hidden`
 * layer so it can never inflate document height or leave blank space after footer.
 */
export const GlobalInkPath = forwardRef<SVGPathElement, GlobalInkPathProps>(
  function GlobalInkPath({ pathD, svgWidth, svgHeight }, ref) {
    return (
      <div className="global-ink-overlay-wrap" aria-hidden="true">
        <svg
          className="global-ink-svg"
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${Math.max(1, svgWidth)} ${Math.max(1, svgHeight)}`}
          fill="none"
        >
          <path
            d={pathD}
            stroke="rgba(25, 44, 80, 0.08)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <path
            ref={ref}
            d={pathD}
            stroke="#F1501B"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />
        </svg>
      </div>
    );
  }
);
