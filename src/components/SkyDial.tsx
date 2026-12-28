import { useRef, useState } from 'react';
import { PERSONAL_CONFIG } from '../data/portfolioData';

export function SkyDial() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [eclipse, setEclipse] = useState(false);
  const [night, setNight] = useState(false);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = Math.max(-140, Math.min(80, dragRef.current.origX + (e.clientX - dragRef.current.startX)));
    const dy = Math.max(-90, Math.min(90, dragRef.current.origY + (e.clientY - dragRef.current.startY)));
    setOffset({ x: dx, y: dy });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <>
      <div className={`sky ${eclipse ? 'eclipse-mode' : ''} ${night ? 'night-mode' : ''}`} aria-hidden="true">
        <div className="sky-planets">
          <span className="sky-planet" style={{ width: '8px', height: '8px', top: '48vh', right: '26%' }} />
          <span className="sky-planet" style={{ width: '5px', height: '5px', top: '56vh', right: '42%' }} />
          <span className="sky-planet" style={{ width: '6px', height: '6px', top: '44vh', right: '58%' }} />
        </div>
        <div
          className="sky-body"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
          }}
        >
          <div
            className="sky-sun"
            title="Drag circle"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            <div className="sky-eclipse" />
            <div className="sky-cgpa">
              <span className="sky-cgpa-label">CGPA</span>
              <span className="sky-cgpa-val">{PERSONAL_CONFIG.academic.cgpa || '7.81'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sky-controls">
        <span>Sky over Jávea · Drag sun</span>
        <button
          type="button"
          className={`sky-pill ${eclipse ? 'active' : ''}`}
          onClick={() => setEclipse((v) => !v)}
        >
          {eclipse ? 'Eclipse On' : 'Preview Eclipse'}
        </button>
        <button
          type="button"
          className={`sky-pill ${night ? 'active' : ''}`}
          onClick={() => setNight((v) => !v)}
        >
          {night ? 'Daylight' : 'Night Sky'}
        </button>
        {(offset.x !== 0 || offset.y !== 0) && (
          <button
            type="button"
            className="sky-pill"
            onClick={() => setOffset({ x: 0, y: 0 })}
          >
            Reset
          </button>
        )}
      </div>
    </>
  );
}
