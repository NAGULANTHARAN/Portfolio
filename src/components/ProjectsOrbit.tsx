import { useEffect, useRef, useState } from 'react';
import { Lang, ProjectItem } from '../data/portfolioData';

interface ProjectsOrbitProps {
  projects: ProjectItem[];
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

function wrapOffset(raw: number, count: number): number {
  let d = ((raw % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function createProjectTextureCanvas(
  project: ProjectItem,
  imgElement?: HTMLImageElement | null
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = project.cardBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const mx = 68;
  const my = 56;
  const mw = canvas.width - mx * 2;
  const mh = canvas.height - my * 2;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(mx, my, mw, mh, 20);
  ctx.clip();

  if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
    const iw = imgElement.naturalWidth;
    const ih = imgElement.naturalHeight;
    const scale = Math.max(mw / iw, mh / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = mx + (mw - sw) / 2;
    const sy = my + (mh - sh) / 2;
    ctx.drawImage(imgElement, sx, sy, sw, sh);

    const imgGrad = ctx.createLinearGradient(mx, my, mx, my + mh);
    imgGrad.addColorStop(0, 'rgba(0,0,0,0.4)');
    imgGrad.addColorStop(0.25, 'rgba(0,0,0,0)');
    imgGrad.addColorStop(0.78, 'rgba(0,0,0,0)');
    imgGrad.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = imgGrad;
    ctx.fillRect(mx, my, mw, mh);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.roundRect(mx + 48, my + 42, 175, 48, 24);
    ctx.fill();
    ctx.fillStyle = '#131313';
    ctx.font = '700 20px "Instrument Sans", sans-serif';
    ctx.fillText('BUILDESTATE', mx + 70, my + 73);
  } else {
    renderMockup(ctx, project, mx, my, mw, mh);
  }

  ctx.restore();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(mx, my, mw, mh, 20);
  ctx.stroke();

  return canvas;
}

function renderMockup(
  ctx: CanvasRenderingContext2D,
  project: ProjectItem,
  mx: number,
  my: number,
  mw: number,
  mh: number
) {
  ctx.fillStyle = '#11161d';
  ctx.fillRect(mx, my, mw, mh);

  const grad = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
  grad.addColorStop(0, '#141a24');
  grad.addColorStop(1, project.accent === '#07BCB4' ? '#123338' : '#351b12');
  ctx.fillStyle = grad;
  ctx.fillRect(mx, my, mw, mh);

  ctx.fillStyle = project.accent;
  ctx.font = '700 22px "Instrument Sans", sans-serif';
  ctx.fillText(project.category, mx + 72, my + 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 64px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(project.title, mx + 72, my + 215);

  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '400 24px "Instrument Sans", sans-serif';
  ctx.fillText(project.durationNote, mx + 72, my + 275);

  let pillX = mx + 72;
  project.deliverables.slice(0, 4).forEach((d) => {
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.roundRect(pillX, my + mh - 140, 210, 50, 25);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 18px "Instrument Sans", sans-serif';
    ctx.fillText(d, pillX + 24, my + mh - 108);
    pillX += 230;
  });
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
    float heightFlare = 1.0 + (cz * 0.44);
    float bentY = (localY * heightFlare) + smile;

    float camDist = 1.90 - cz;
    float fov = 2.65;

    float sx = (cx * fov) / (camDist * uAspect);
    float sy = (bentY * fov * uScaleY) / camDist;

    gl_Position = vec4(sx, sy - 0.04, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uAberration;
  uniform float uAlpha;

  void main() {
    float shift = uAberration * 0.016;
    float r = texture2D(uTex, vec2(clamp(vUv.x + shift, 0.0, 1.0), vUv.y)).r;
    float g = texture2D(uTex, vUv).g;
    float b = texture2D(uTex, vec2(clamp(vUv.x - shift, 0.0, 1.0), vUv.y)).b;

    vec2 edge = abs(vUv - 0.5) * 2.0;
    float vignette = 1.0 - smoothstep(0.85, 1.0, max(edge.x, edge.y)) * 0.12;

    gl_FragColor = vec4(r * vignette, g * vignette, b * vignette, uAlpha);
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

export function ProjectsOrbit({ projects, lang, onSelectProject }: ProjectsOrbitProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [webglReady, setWebglReady] = useState(true);

  const count = projects.length;
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startPos: number;
    moved: boolean;
  }>({ active: false, startX: 0, startPos: 0, moved: false });

  useEffect(() => {
    setActiveIndex(0);
    targetPosRef.current = 0;
    currentPosRef.current = 0;
  }, [lang, count]);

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
    const uAberrationLoc = gl.getUniformLocation(program, 'uAberration');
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

      upload(createProjectTextureCanvas(proj));

      if (proj.imageUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => upload(createProjectTextureCanvas(proj, img));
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
      const lerp = prefersReduced ? 1 : 0.1;
      currentPosRef.current += (targetPosRef.current - currentPosRef.current) * lerp;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const aspect = canvas.width / Math.max(1, canvas.height);
      const isCompact = canvas.width < 760;

      gl.uniform1f(uAspectLoc, aspect);
      gl.uniform1f(uCardAspectLoc, isCompact ? 1.18 : 1.33);
      gl.uniform1f(uRadiusLoc, isCompact ? 2.4 : 3.1);
      gl.uniform1f(uSpacingLoc, isCompact ? 1.35 : 1.56);
      gl.uniform1f(uScaleYLoc, isCompact ? 0.88 : 0.92);
      gl.uniform1f(uCurveLoc, isCompact ? 0.05 : 0.065);
      gl.uniform1i(uTexLoc, 0);

      const order = projects
        .map((_, idx) => ({
          idx,
          offset: wrapOffset(idx - currentPosRef.current, count),
        }))
        .sort((a, b) => Math.abs(b.offset) - Math.abs(a.offset));

      for (const item of order) {
        const dist = Math.abs(item.offset);
        if (dist > 2.2) continue;

        const aberration = Math.min(1, dist * 0.48);
        const alpha = Math.max(0.35, 1 - dist * 0.32);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[item.idx]);
        gl.uniform1f(uOffsetLoc, item.offset);
        gl.uniform1f(uAberrationLoc, aberration);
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

  const stepTo = (nextIdx: number) => {
    const clamped = ((nextIdx % count) + count) % count;
    setActiveIndex(clamped);
    targetPosRef.current = clamped;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startPos: targetPosRef.current,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    const sensitivity = Math.max(220, window.innerWidth * 0.28);
    targetPosRef.current = dragRef.current.startPos - dx / sensitivity;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;

    if (!dragRef.current.moved) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (relX < 0.26) {
        stepTo(activeIndex - 1);
      } else if (relX > 0.74) {
        stepTo(activeIndex + 1);
      } else {
        onSelectProject(projects[activeIndex]);
      }
      return;
    }

    const snapped = Math.round(targetPosRef.current);
    targetPosRef.current = snapped;
    setActiveIndex(((snapped % count) + count) % count);
  };

  const activeProject = projects[activeIndex] ?? projects[0];
  if (!activeProject) return null;

  return (
    <div className="orbit-wrapper">
      <div
        ref={stageRef}
        className="orbit-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="region"
        aria-label="Selected Projects Orbit Carousel"
      >
        <div className="orbit-bg-watermark" aria-hidden="true">
          WORK
        </div>

        <div className="orbit-overlay-head">
          <h2 className="orbit-overlay-title">{lang === 'es' ? 'FEATURED EDITS' : 'SELECTED WORK'}</h2>
          <span className="orbit-overlay-sub">Drag or click arrows to explore</span>
        </div>

        {webglReady ? (
          <canvas ref={canvasRef} className="orbit-webgl-canvas" />
        ) : (
          <div className="orbit-fallback-card">
            {activeProject.imageUrl ? (
              <img src={activeProject.imageUrl} alt={activeProject.title} className="orbit-fallback-img" />
            ) : (
              <div className="orbit-fallback-placeholder">
                <span>{activeProject.title}</span>
              </div>
            )}
          </div>
        )}

        <div className="orbit-bottom-bar">
          <button
            type="button"
            className="orbit-step-btn"
            onClick={() => stepTo(activeIndex - 1)}
            aria-label="Previous project"
          >
            ‹
          </button>
          <span className="orbit-counter">
            0{activeIndex + 1} / 0{count}
          </span>
          <button
            type="button"
            className="orbit-step-btn"
            onClick={() => stepTo(activeIndex + 1)}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      </div>

      <div className="orbit-detail-card">
        <div className="orbit-detail-head">
          <div>
            <span className="orbit-card-cat" style={{ color: activeProject.accent }}>
              {lang === 'es' ? activeProject.categoryEs : activeProject.category} · {activeProject.year}
            </span>
            <h3 className="orbit-detail-title">{activeProject.title}</h3>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                GitHub ↗
              </a>
            )}
            <button
              type="button"
              className="btn btn-stone"
              onClick={() => onSelectProject(activeProject)}
            >
              View Project ↗
            </button>
          </div>
        </div>

        <p className="orbit-detail-desc">
          {lang === 'es' ? activeProject.summaryEs : activeProject.summary}
        </p>

        <div className="orbit-detail-meta">
          <ul className="orbit-tech-list">
            {activeProject.deliverables.map((d) => (
              <li key={d} className="orbit-tech-pill">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
