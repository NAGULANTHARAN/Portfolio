import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { AnimatedPen } from './AnimatedPen';
import { GlobalInkPath } from './GlobalInkPath';

gsap.registerPlugin(ScrollTrigger);

export type PenMode =
  | 'scroll'
  | 'mouse'
  | 'hover'
  | 'click'
  | 'drag'
  | 'text-input'
  | 'idle';

interface ScrollAnimationContextValue {
  penRef: React.RefObject<HTMLDivElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  pathVersion: number;
  refreshPaths: () => void;
  notifyHeroSignatureDone: () => void;
  setPenDragState: (active: boolean, deltaX?: number) => void;
  getPointOnPathAtY: (docY: number) => { x: number; y: number } | null;
  subscribePathY: (cb: (drawnY: number) => void) => () => void;
}

const ScrollAnimationContext = createContext<ScrollAnimationContextValue | null>(null);

export function useScrollAnimation() {
  return useContext(ScrollAnimationContext);
}

interface ScrollAnimationProviderProps {
  enabled: boolean;
  children: ReactNode;
}

interface PathMetrics {
  d: string;
  width: number;
  height: number;
  yStart: number;
  yEnd: number;
}

/**
 * Finds the arc-length along a monotonically descending SVG path whose
 * Y coordinate matches targetY, keeping the pen tip locked to the ink stroke
 * while maintaining a centered viewport composition.
 */
function findLengthForY(
  pathEl: SVGPathElement,
  totalLen: number,
  targetY: number
): number {
  let lo = 0;
  let hi = totalLen;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) * 0.5;
    if (pathEl.getPointAtLength(mid).y < targetY) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}

const INTERACTIVE_SELECTOR =
  'button, a, [role="button"], .toolkit-item, .roadmap-milestone-interactive, [data-pen-interactive]';
const INPUT_SELECTOR = 'input, textarea, select';

export function ScrollAnimationProvider({ enabled, children }: ScrollAnimationProviderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const penRef = useRef<HTMLDivElement | null>(null);
  const inkPathRef = useRef<SVGPathElement | null>(null);
  const inkSplashLayerRef = useRef<HTMLDivElement | null>(null);
  const heroSignatureDoneRef = useRef(false);

  // Unified interactive pen state refs (avoid React re-renders during 60fps pointer/scroll tracking)
  const penModeRef = useRef<PenMode>('scroll');
  const lastPointerRef = useRef({ x: 0, y: 0, hasPointer: false });
  const dragStateRef = useRef({ active: false, deltaX: 0 });
  const idleTimerRef = useRef<number | null>(null);
  const clickResetTimerRef = useRef<number | null>(null);
  const scrollTargetRef = useRef({ x: 0, y: 0, rot: -45, initialized: false });
  const drawnYRef = useRef(0);
  const pathListenersRef = useRef<Set<(drawnY: number) => void>>(new Set());
  const [pathVersion, setPathVersion] = useState(0);

  const quickMoveRef = useRef<{
    x: ((val: number) => gsap.core.Tween) | null;
    y: ((val: number) => gsap.core.Tween) | null;
    rot: ((val: number) => gsap.core.Tween) | null;
    scale: ((val: number) => gsap.core.Tween) | null;
  }>({ x: null, y: null, rot: null, scale: null });

  const [metrics, setMetrics] = useState<PathMetrics>({
    d: 'M 600 280 L 600 2400',
    width: 1200,
    height: 2600,
    yStart: 280,
    yEnd: 2400,
  });

  const computeGlobalPath = useCallback(() => {
    if (!enabled) return;
    const root = containerRef.current;
    if (!root) return;

    const width = root.clientWidth || window.innerWidth;
    // Measure actual layout bounds from the last visible content block (footer) so SVG never inflates page height
    const footerEl = root.querySelector<HTMLElement>('footer');
    const rootRect = root.getBoundingClientRect();
    const measuredHeight = footerEl
      ? Math.round(footerEl.getBoundingClientRect().bottom - rootRect.top)
      : root.scrollHeight;
    const height = Math.max(measuredHeight, window.innerHeight);
    const isMobile = width < 768;

    const anchors = Array.from(root.querySelectorAll<HTMLElement>('[data-pen-anchor]'));
    if (anchors.length < 2) return;

    const centerX = Math.round(width * 0.5);
    const swayAmp = isMobile ? Math.min(26, width * 0.07) : Math.min(72, width * 0.065);

    const points: Array<{ x: number; y: number }> = [];
    anchors.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const top = rect.top - rootRect.top;
      let y = Math.round(top + Math.min(rect.height * 0.14, 90));
      if (idx === 0) {
        y = Math.round(Math.min(height * 0.25, top + rect.height * 0.52));
      } else if (idx === anchors.length - 1) {
        y = Math.round(top + Math.min(rect.height * 0.34, 150));
      }
      // Guarantee strictly increasing Y for deterministic Y->length mapping
      if (points.length > 0 && y <= points[points.length - 1].y + 40) {
        y = points[points.length - 1].y + 40;
      }

      const xOffset = idx === 0 || idx === anchors.length - 1 ? 0 : idx % 2 === 0 ? swayAmp : -swayAmp;
      points.push({ x: Math.round(centerX + xOffset), y });
    });

    const yStart = points[0].y;
    const yEnd = points[points.length - 1].y;

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midY = Math.round((p0.y + p1.y) / 2);
      const ctrlSway = isMobile ? 14 : i % 2 === 0 ? 44 : -44;
      d += ` C ${p0.x + ctrlSway} ${midY}, ${p1.x - ctrlSway} ${midY}, ${p1.x} ${p1.y}`;
    }

    setMetrics((prev) => {
      if (
        prev.d === d &&
        prev.width === width &&
        prev.height === height &&
        prev.yStart === yStart &&
        prev.yEnd === yEnd
      ) {
        return prev;
      }
      return { d, width, height, yStart, yEnd };
    });
  }, [enabled]);

  const getPointOnPathAtY = useCallback((docY: number) => {
    const pathEl = inkPathRef.current;
    if (!pathEl) return null;
    const totalLen = pathEl.getTotalLength();
    if (totalLen <= 1) return null;
    const clampedY = Math.max(metrics.yStart, Math.min(metrics.yEnd, docY));
    const lenAt = findLengthForY(pathEl, totalLen, clampedY);
    const pt = pathEl.getPointAtLength(lenAt);
    return { x: pt.x, y: pt.y };
  }, [metrics.yStart, metrics.yEnd]);

  const subscribePathY = useCallback((cb: (drawnY: number) => void) => {
    pathListenersRef.current.add(cb);
    cb(drawnYRef.current);
    return () => {
      pathListenersRef.current.delete(cb);
    };
  }, []);

  const refreshPaths = useCallback(() => {
    computeGlobalPath();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [computeGlobalPath]);

  const notifyHeroSignatureDone = useCallback(() => {
    heroSignatureDoneRef.current = true;
    ScrollTrigger.refresh();
  }, []);

  const setPenDragState = useCallback((active: boolean, deltaX = 0) => {
    dragStateRef.current = { active, deltaX };
    if (!enabled) return;
    if (active) {
      penModeRef.current = 'drag';
      const clampedRot = Math.max(-68, Math.min(-18, -42 + deltaX * 0.25));
      quickMoveRef.current.rot?.(clampedRot);
      quickMoveRef.current.scale?.(0.96);
    } else {
      penModeRef.current = 'mouse';
      quickMoveRef.current.rot?.(-44);
      quickMoveRef.current.scale?.(1);
    }
  }, [enabled]);

  const spawnClickInkMark = useCallback((x: number, y: number) => {
    const layer = inkSplashLayerRef.current;
    if (!layer) return;

    const mark = document.createElement('span');
    mark.className = 'pen-click-ink-mark';
    mark.style.left = `${x}px`;
    mark.style.top = `${y}px`;
    layer.appendChild(mark);

    window.setTimeout(() => {
      mark.remove();
    }, 520);
  }, []);

  useEffect(() => {
    if (!enabled) {
      heroSignatureDoneRef.current = false;
      document.documentElement.classList.remove('pen-cursor-active');
      if (inkSplashLayerRef.current) {
        inkSplashLayerRef.current.innerHTML = '';
      }
      ScrollTrigger.getAll().forEach((st) => st.kill());
      return;
    }

    heroSignatureDoneRef.current = false;
    const raf = requestAnimationFrame(() => computeGlobalPath());
    const t1 = window.setTimeout(() => computeGlobalPath(), 250);
    const t2 = window.setTimeout(() => computeGlobalPath(), 900);

    const onResize = () => computeGlobalPath();
    window.addEventListener('resize', onResize, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        computeGlobalPath();
        ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', onResize);
    };
  }, [enabled, computeGlobalPath]);

  // Global scroll-driven path animation
  useLayoutEffect(() => {
    if (!enabled) return;

    const pathEl = inkPathRef.current;
    const penEl = penRef.current;
    const rootEl = containerRef.current;
    if (!pathEl || !penEl || !rootEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalLen = pathEl.getTotalLength();

    if (prefersReduced || totalLen <= 1) {
      pathEl.style.strokeDasharray = 'none';
      pathEl.style.strokeDashoffset = '0';
      drawnYRef.current = metrics.yEnd;
      pathListenersRef.current.forEach((cb) => cb(metrics.yEnd));
      setPathVersion((v) => v + 1);
      return;
    }

    pathEl.style.strokeDasharray = `${totalLen}`;
    pathEl.style.strokeDashoffset = `${totalLen}`;
    setPathVersion((v) => v + 1);

    const ctx = gsap.context(() => {
      const updateAtProgress = (progress: number) => {
        if (window.scrollY < 28 && !heroSignatureDoneRef.current) {
          drawnYRef.current = 0;
          pathListenersRef.current.forEach((cb) => cb(0));
          return;
        }

        const clamped = Math.max(0, Math.min(1, progress));
        const targetY = metrics.yStart + clamped * (metrics.yEnd - metrics.yStart);
        const lenAt = findLengthForY(pathEl, totalLen, targetY);

        pathEl.style.strokeDashoffset = `${Math.max(0, totalLen - lenAt)}`;

        const pt = pathEl.getPointAtLength(lenAt);
        drawnYRef.current = pt.y;
        pathListenersRef.current.forEach((cb) => cb(pt.y));

        const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, lenAt + 6));
        const ptBehind = pathEl.getPointAtLength(Math.max(0, lenAt - 6));

        const dx = ptAhead.x - ptBehind.x;
        const dy = ptAhead.y - ptBehind.y;
        const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const tilt = -46 + Math.max(-14, Math.min(14, rawDeg * 0.14));

        const viewX = pt.x;
        const viewY = pt.y - window.scrollY;
        scrollTargetRef.current = { x: viewX, y: viewY, rot: tilt, initialized: true };

        // Move pen along path when in scroll or idle mode
        if (penModeRef.current === 'scroll' || penModeRef.current === 'idle') {
          gsap.set(penEl, {
            x: viewX,
            y: viewY,
            rotation: tilt,
            scale: 1,
            opacity: 1,
          });
        }
      };

      const st = ScrollTrigger.create({
        trigger: rootEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        onUpdate: (self) => updateAtProgress(self.progress),
      });

      if (window.scrollY >= 28) {
        updateAtProgress(st.progress);
      }
    }, rootEl);

    return () => {
      ctx.revert();
    };
  }, [enabled, metrics]);

  // Interactive desktop pointer, hover, click, drag, and text-input controller
  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('pen-cursor-active');
      return;
    }

    const penEl = penRef.current;
    if (!penEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

    if (prefersReduced || !isFinePointer) {
      document.documentElement.classList.remove('pen-cursor-active');
      return;
    }

    document.documentElement.classList.add('pen-cursor-active');

    const xTo = gsap.quickTo(penEl, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(penEl, 'y', { duration: 0.16, ease: 'power3.out' });
    const rotTo = gsap.quickTo(penEl, 'rotation', { duration: 0.22, ease: 'power3.out' });
    const scaleTo = gsap.quickTo(penEl, 'scale', { duration: 0.18, ease: 'power2.out' });

    quickMoveRef.current = { x: xTo, y: yTo, rot: rotTo, scale: scaleTo };

    const scheduleIdleReturn = () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        if (dragStateRef.current.active) return;
        penModeRef.current = 'idle';
        rotTo(-45);
        scaleTo(1);
      }, 1700);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      const prevX = lastPointerRef.current.hasPointer ? lastPointerRef.current.x : e.clientX;
      const prevY = lastPointerRef.current.hasPointer ? lastPointerRef.current.y : e.clientY;
      const vx = e.clientX - prevX;
      const vy = e.clientY - prevY;

      lastPointerRef.current = { x: e.clientX, y: e.clientY, hasPointer: true };
      gsap.set(penEl, { opacity: 1 });

      const target = e.target as HTMLElement | null;
      const inputEl = target?.closest(INPUT_SELECTOR) as HTMLElement | null;
      const interactiveEl = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;

      if (dragStateRef.current.active) {
        penModeRef.current = 'drag';
        xTo(e.clientX);
        yTo(e.clientY);
        const dragRot = Math.max(-68, Math.min(-18, -42 + dragStateRef.current.deltaX * 0.22));
        rotTo(dragRot);
        scaleTo(0.96);
        scheduleIdleReturn();
        return;
      }

      if (inputEl) {
        penModeRef.current = 'text-input';
        // Slight offset keeps typing area and text caret unobstructed
        xTo(e.clientX + 6);
        yTo(e.clientY + 6);
        rotTo(-34);
        scaleTo(0.96);
        scheduleIdleReturn();
        return;
      }

      if (interactiveEl) {
        penModeRef.current = 'hover';
        xTo(e.clientX);
        yTo(e.clientY);
        rotTo(-27);
        scaleTo(1.04);
        scheduleIdleReturn();
        return;
      }

      penModeRef.current = 'mouse';
      const velocityTilt = Math.max(-62, Math.min(-26, -45 + vx * 0.35 - vy * 0.12));
      xTo(e.clientX);
      yTo(e.clientY);
      rotTo(velocityTilt);
      scaleTo(1);
      scheduleIdleReturn();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (dragStateRef.current.active) return;

      penModeRef.current = 'click';
      xTo(e.clientX);
      yTo(e.clientY);
      rotTo(-20);
      scaleTo(0.9);
      spawnClickInkMark(e.clientX, e.clientY);

      if (clickResetTimerRef.current) window.clearTimeout(clickResetTimerRef.current);
      clickResetTimerRef.current = window.setTimeout(() => {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        if (el?.closest(INPUT_SELECTOR)) {
          penModeRef.current = 'text-input';
          rotTo(-34);
          scaleTo(0.96);
        } else if (el?.closest(INTERACTIVE_SELECTOR)) {
          penModeRef.current = 'hover';
          rotTo(-27);
          scaleTo(1.04);
        } else {
          penModeRef.current = 'mouse';
          rotTo(-45);
          scaleTo(1);
        }
      }, 170);
    };

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      const inputEl = target?.closest(INPUT_SELECTOR) as HTMLElement | null;
      if (!inputEl) return;
      penModeRef.current = 'text-input';
      const rect = inputEl.getBoundingClientRect();
      // Rest gently near top-right corner of the field so typing/caret stay completely clear
      xTo(Math.min(window.innerWidth - 28, rect.right - 18));
      yTo(Math.max(24, rect.top + 14));
      rotTo(-32);
      scaleTo(0.95);
    };

    const onFocusOut = () => {
      if (penModeRef.current === 'text-input') {
        penModeRef.current = 'mouse';
        rotTo(-45);
        scaleTo(1);
      }
    };

    const onScroll = () => {
      if (dragStateRef.current.active) return;
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl && activeEl.matches(INPUT_SELECTOR)) return;

      penModeRef.current = 'scroll';
      if (scrollTargetRef.current.initialized) {
        xTo(scrollTargetRef.current.x);
        yTo(scrollTargetRef.current.y);
        rotTo(scrollTargetRef.current.rot);
        scaleTo(1);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.documentElement.classList.remove('pen-cursor-active');
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (clickResetTimerRef.current) window.clearTimeout(clickResetTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
      window.removeEventListener('scroll', onScroll);
      quickMoveRef.current = { x: null, y: null, rot: null, scale: null };
    };
  }, [enabled, spawnClickInkMark]);

  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <ScrollAnimationContext.Provider
      value={{
        penRef,
        containerRef,
        pathVersion,
        refreshPaths,
        notifyHeroSignatureDone,
        setPenDragState,
        getPointOnPathAtY,
        subscribePathY,
      }}
    >
      <div ref={containerRef} className="notebook-canvas-root">
        <GlobalInkPath
          ref={inkPathRef}
          pathD={metrics.d}
          svgWidth={metrics.width}
          svgHeight={metrics.height}
        />
        {children}
        <div ref={inkSplashLayerRef} className="pen-ink-splash-layer" aria-hidden="true" />
        <AnimatedPen ref={penRef} lang="en" />
      </div>
    </ScrollAnimationContext.Provider>
  );
}
