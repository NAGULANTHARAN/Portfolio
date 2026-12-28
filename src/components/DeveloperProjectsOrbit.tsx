import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { useScrollAnimation } from './ScrollAnimationProvider';

gsap.registerPlugin(ScrollTrigger);

interface DeveloperProjectsOrbitProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

function createDeveloperPreviewCanvas(
  project: ProjectItem,
  imgElement?: HTMLImageElement | null
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1100;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const mx = 24;
  const my = 20;
  const mw = canvas.width - mx * 2;
  const mh = canvas.height - my * 2;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(mx, my, mw, mh, 22);
  ctx.clip();

  if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
    // Draw actual project screenshot preserving original colors without colored card frame
    const iw = imgElement.naturalWidth;
    const ih = imgElement.naturalHeight;
    const scale = Math.max(mw / iw, mh / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = mx + (mw - sw) / 2;
    const sy = my + (mh - sh) / 2;
    ctx.drawImage(imgElement, sx, sy, sw, sh);
  } else {
    // Library Management System preview screen
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(mx, my, mw, mh);

    // Top browser bar
    ctx.fillStyle = '#192C50';
    ctx.fillRect(mx, my, mw, 72);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px "Kalam", cursive, sans-serif';
    ctx.fillText(project.title, mx + 42, my + 46);

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.roundRect(mx + mw - 160, my + 18, 118, 36, 18);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Kalam", cursive, sans-serif';
    ctx.fillText('● LIVE', mx + mw - 130, my + 42);

    // Sidebar
    ctx.fillStyle = '#eef2f6';
    ctx.fillRect(mx, my + 72, 290, mh - 72);

    const nav = ['Book Catalog', 'Borrowing Desk', 'Member Records', 'Returns & History'];
    nav.forEach((label, idx) => {
      if (idx === 0) {
        ctx.fillStyle = 'rgba(241, 80, 27, 0.14)';
        ctx.beginPath();
        ctx.roundRect(mx + 22, my + 114 + idx * 68, 246, 52, 12);
        ctx.fill();
        ctx.fillStyle = '#F1501B';
      } else {
        ctx.fillStyle = '#475569';
      }
      ctx.font = '700 22px "Kalam", cursive, sans-serif';
      ctx.fillText(label, mx + 42, my + 148 + idx * 68);
    });

    // Search Bar
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(mx + 332, my + 112, mw - 380, 58, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '400 22px "Kalam", cursive, sans-serif';
    ctx.fillText('Search books by title, author, category, or ISBN...', mx + 362, my + 149);

    // Book Catalog Rows
    const books = [
      { title: 'Clean Architecture', author: 'Robert C. Martin', status: 'Available' },
      { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', status: 'Borrowed' },
      { title: 'Database System Concepts', author: 'Abraham Silberschatz', status: 'Available' },
      { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', status: 'Available' },
    ];

    let rowY = my + 210;
    books.forEach((b) => {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(mx + 332, rowY, mw - 380, 148, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = b.status === 'Available' ? '#192C50' : '#F1501B';
      ctx.beginPath();
      ctx.roundRect(mx + 362, rowY + 28, 62, 92, 8);
      ctx.fill();

      ctx.fillStyle = '#192C50';
      ctx.font = '700 28px "Kalam", cursive, sans-serif';
      ctx.fillText(b.title, mx + 454, rowY + 66);

      ctx.fillStyle = '#475569';
      ctx.font = '400 22px "Kalam", cursive, sans-serif';
      ctx.fillText(`Author: ${b.author}`, mx + 454, rowY + 106);

      ctx.fillStyle = b.status === 'Available' ? '#dcfce7' : '#ffedd5';
      ctx.beginPath();
      ctx.roundRect(mx + mw - 230, rowY + 50, 148, 46, 23);
      ctx.fill();

      ctx.fillStyle = b.status === 'Available' ? '#166534' : '#c2410c';
      ctx.font = '700 20px "Kalam", cursive, sans-serif';
      ctx.fillText(b.status, mx + mw - 196, rowY + 80);

      rowY += 174;
    });
  }

  ctx.restore();

  // Subtle crisp outline directly on screenshot edges
  ctx.strokeStyle = 'rgba(25, 44, 80, 0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(mx, my, mw, mh, 22);
  ctx.stroke();

  return canvas;
}

const VERT_SRC = `
  attribute vec2 aUv;
  varying vec2 vUv;
  uniform float uOffset;
  uniform float uAspect;
  uniform float uCardAspect;
  uniform float uRadius;
  uniform float uSpacing;
  uniform float uScaleY;
  uniform float uCurve;

  void main() {
    vUv = aUv;
    float localX = (aUv.x - 0.5) * uCardAspect;
    float localY = (aUv.y - 0.5);

    float arcX = uOffset * uSpacing + localX;
    float theta = arcX / uRadius;

    float cx = sin(theta) * uRadius;
    float cz = (1.0 - cos(theta)) * uRadius * 1.15;

    float smile = (arcX * arcX) * uCurve;
    float heightFlare = 1.0 + (cz * 0.42);
    float bentY = (localY * heightFlare) + smile;

    float camDist = 1.92 - cz;
    float fov = 2.65;

    float sx = (cx * fov) / (camDist * uAspect);
    float sy = (bentY * fov * uScaleY) / camDist;

    gl_Position = vec4(sx, sy - 0.02, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uAlpha;

  void main() {
    vec4 texColor = texture2D(uTex, vUv);
    gl_FragColor = vec4(texColor.rgb, texColor.a * uAlpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function DeveloperProjectsOrbit({
  projects,
  onSelectProject,
}: DeveloperProjectsOrbitProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const detailsWrapRef = useRef<HTMLDivElement | null>(null);
  const titleUnderlineRef = useRef<SVGPathElement | null>(null);
  const manualOverrideUntilRef = useRef(0);
  const scrollAnim = useScrollAnimation();
  const setPenDragState = scrollAnim?.setPenDragState;

  const [targetIndex, setTargetIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [webglReady, setWebglReady] = useState(true);

  const count = projects.length;
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const settledIndexRef = useRef(0);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startPos: number;
    moved: boolean;
  }>({ active: false, startX: 0, startPos: 0, moved: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || count === 0) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const segX = 24;
    const segY = 8;
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let y = 0; y <= segY; y++) {
      for (let x = 0; x <= segX; x++) {
        uvs.push(x / segX, y / segY);
      }
    }
    for (let y = 0; y < segY; y++) {
      for (let x = 0; x < segX; x++) {
        const a = y * (segX + 1) + x;
        const b = a + 1;
        const c = a + (segX + 1);
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);

    const aUvLoc = gl.getAttribLocation(program, 'aUv');
    gl.enableVertexAttribArray(aUvLoc);
    gl.vertexAttribPointer(aUvLoc, 2, gl.FLOAT, false, 0, 0);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const uOffsetLoc = gl.getUniformLocation(program, 'uOffset');
    const uAspectLoc = gl.getUniformLocation(program, 'uAspect');
    const uCardAspectLoc = gl.getUniformLocation(program, 'uCardAspect');
    const uRadiusLoc = gl.getUniformLocation(program, 'uRadius');
    const uSpacingLoc = gl.getUniformLocation(program, 'uSpacing');
    const uScaleYLoc = gl.getUniformLocation(program, 'uScaleY');
    const uCurveLoc = gl.getUniformLocation(program, 'uCurve');
    const uTexLoc = gl.getUniformLocation(program, 'uTex');
    const uAlphaLoc = gl.getUniformLocation(program, 'uAlpha');

    const textures: WebGLTexture[] = projects.map((proj) => {
      const tex = gl.createTexture()!;
      const upload = (sourceCanvas: HTMLCanvasElement) => {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
      };

      upload(createDeveloperPreviewCanvas(proj));

      if (proj.imageUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => upload(createDeveloperPreviewCanvas(proj, img));
        img.src = proj.imageUrl;
      }

      return tex;
    });

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let rafId = 0;
    const render = () => {
      resizeCanvas();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lerp = prefersReduced ? 1 : 0.11;
      currentPosRef.current += (targetPosRef.current - currentPosRef.current) * lerp;

      // Trigger settled slide update only once carousel settles smoothly
      if (!dragRef.current.active && Math.abs(targetPosRef.current - currentPosRef.current) < 0.015) {
        currentPosRef.current = targetPosRef.current;
        const settled = Math.max(0, Math.min(count - 1, Math.round(targetPosRef.current)));
        if (settledIndexRef.current !== settled) {
          settledIndexRef.current = settled;
          setSettledIndex(settled);
        }
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const aspect = canvas.width / Math.max(1, canvas.height);
      const isCompact = canvas.width < 760;

      gl.uniform1f(uAspectLoc, aspect);
      gl.uniform1f(uCardAspectLoc, isCompact ? 1.24 : 1.44);
      gl.uniform1f(uRadiusLoc, isCompact ? 2.5 : 3.2);
      gl.uniform1f(uSpacingLoc, isCompact ? 1.42 : 1.62);
      gl.uniform1f(uScaleYLoc, isCompact ? 0.92 : 0.96);
      gl.uniform1f(uCurveLoc, isCompact ? 0.045 : 0.055);
      gl.uniform1i(uTexLoc, 0);

      // Map 2 unique projects horizontally along the concave arc without duplicating cards
      const order = projects
        .map((_, idx) => ({
          idx,
          offset: (idx - currentPosRef.current) * 0.98,
        }))
        .sort((a, b) => Math.abs(b.offset) - Math.abs(a.offset));

      for (const item of order) {
        const dist = Math.abs(item.offset);
        const alpha = Math.max(0.45, 1 - dist * 0.42);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[item.idx]);
        gl.uniform1f(uOffsetLoc, item.offset);
        gl.uniform1f(uAlphaLoc, alpha);

        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(uvBuf);
      gl.deleteBuffer(idxBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [projects, count]);

  // Handwriting ink-reveal sequence whenever the settled active project changes
  useLayoutEffect(() => {
    const wrap = detailsWrapRef.current;
    const underline = titleUnderlineRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const titleEl = wrap.querySelector<HTMLElement>('.dev-work-title');
    const bodyEl = wrap.querySelector<HTMLElement>('.dev-work-body-reveal');

    if (prefersReduced) {
      if (underline) {
        underline.style.strokeDasharray = 'none';
        underline.style.strokeDashoffset = '0';
      }
      if (titleEl) gsap.set(titleEl, { opacity: 1, clipPath: 'inset(0 0% 0 0)' });
      if (bodyEl) gsap.set(bodyEl, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (underline) {
        const len = underline.getTotalLength();
        underline.style.strokeDasharray = `${len}`;
        underline.style.strokeDashoffset = `${len}`;
      }

      if (titleEl) {
        tl.fromTo(
          titleEl,
          { opacity: 0.15, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'power2.out' }
        );
      }

      if (underline) {
        tl.to(underline, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out' }, '-=0.22');
      }

      if (bodyEl) {
        tl.fromTo(
          bodyEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.18'
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, [settledIndex]);

  // Scroll-driven horizontal rotation along the concave arc (no pinning / no extra page height)
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || count < 2) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top 62%',
        end: 'bottom 38%',
        scrub: true,
        onUpdate: (self) => {
          if (dragRef.current.active || Date.now() < manualOverrideUntilRef.current) {
            return;
          }
          const nextPos = Math.max(0, Math.min(count - 1, self.progress * (count - 1)));
          targetPosRef.current = nextPos;
          const rounded = Math.round(nextPos);
          setTargetIndex((prev) => (prev === rounded ? prev : rounded));
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [count]);

  const stepTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(count - 1, nextIdx));
    manualOverrideUntilRef.current = Date.now() + 1200;
    setTargetIndex(clamped);
    targetPosRef.current = clamped;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    manualOverrideUntilRef.current = Date.now() + 1200;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startPos: targetPosRef.current,
      moved: false,
    };
    setPenDragState?.(true, 0);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    const sensitivity = Math.max(220, window.innerWidth * 0.28);
    const next = dragRef.current.startPos - dx / sensitivity;
    targetPosRef.current = Math.max(-0.18, Math.min(count - 1 + 0.18, next));
    setPenDragState?.(true, Math.max(-90, Math.min(90, dx)));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setPenDragState?.(false, 0);

    if (!dragRef.current.moved) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (relX < 0.28 && targetIndex > 0) {
        stepTo(targetIndex - 1);
      } else if (relX > 0.72 && targetIndex < count - 1) {
        stepTo(targetIndex + 1);
      } else {
        onSelectProject(projects[settledIndex]);
      }
      return;
    }

    const snapped = Math.max(0, Math.min(count - 1, Math.round(targetPosRef.current)));
    stepTo(snapped);
  };

  const settledProject = projects[settledIndex] ?? projects[0];
  if (!settledProject) return null;

  return (
    <div ref={wrapperRef} className="dev-orbit-wrapper">
      <div
        className="dev-orbit-stage"
        data-pen-drag="carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="region"
        aria-label="Developer Projects Carousel"
      >
        {webglReady ? (
          <canvas ref={canvasRef} className="dev-orbit-canvas" />
        ) : (
          <div className="dev-orbit-fallback">
            {settledProject.imageUrl ? (
              <img
                src={settledProject.imageUrl}
                alt={settledProject.title}
                className="dev-orbit-fallback-img"
              />
            ) : (
              <div className="dev-orbit-fallback-box">{settledProject.title}</div>
            )}
          </div>
        )}

        <div className="dev-orbit-controls">
          <button
            type="button"
            className="dev-orbit-arrow"
            onClick={() => stepTo(targetIndex - 1)}
            disabled={targetIndex === 0}
            aria-label="Previous project"
          >
            ‹
          </button>
          <span className="dev-orbit-counter">
            0{targetIndex + 1} / 0{count}
          </span>
          <button
            type="button"
            className="dev-orbit-arrow"
            onClick={() => stepTo(targetIndex + 1)}
            disabled={targetIndex === count - 1}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      </div>

      {/* Dynamic Handwritten Active Project Details Below Carousel */}
      <div ref={detailsWrapRef} key={settledProject.id} className="dev-work-details-stage">
        <div className="dev-work-meta-row">
          <span className="dev-work-category">{settledProject.category}</span>
          <span className="dev-work-live-pill">
            ● {settledProject.status || 'Live'}
          </span>
        </div>

        <div className="dev-work-title-box">
          <h3 className="dev-work-title">{settledProject.title}</h3>
          <svg
            className="dev-work-title-underline"
            viewBox="0 0 280 16"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={titleUnderlineRef}
              d="M 4 10 Q 140 3, 276 9"
              stroke="#F1501B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="dev-work-body-reveal">
          <p className="dev-work-desc">{settledProject.summary}</p>

          <ul className="dev-work-tech-list" aria-label="Technologies">
            {settledProject.deliverables.map((tech) => (
              <li key={tech} className="dev-work-tech-chip">
                {tech}
              </li>
            ))}
          </ul>

          <div className="dev-work-links">
            <button
              type="button"
              className="btn-notebook btn-notebook-ink"
              onClick={() => onSelectProject(settledProject)}
            >
              View Project
            </button>

            {settledProject.projectUrl && (
              <a
                href={settledProject.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-notebook btn-notebook-outline"
              >
                Live Project ↗
              </a>
            )}

            {settledProject.githubUrl && (
              <a
                href={settledProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-external-link"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
