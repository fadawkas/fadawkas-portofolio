import { useEffect, useId, useRef } from 'react';

const center = 140;
const maxLag = 100;

export function CursorTrail() {
  const filterId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const dropRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const drop = dropRef.current;
    if (!svg || !drop) return;

    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let x = 0;
    let y = 0;
    let tailX = 0;
    let tailY = 0;
    let active = false;
    let lastFrame = 0;
    let frame = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      active = false;
      svg.style.opacity = '0';
    };

    const draw = (now: number) => {
      const dx = x - tailX;
      const dy = y - tailY;
      const distance = Math.hypot(dx, dy);
      const remaining = distance < 0.5 ? 0 : Math.min(distance, maxLag) * Math.exp(-(now - lastFrame) / 90);
      const lag = distance ? remaining / distance : 0;
      tailX = x - dx * lag;
      tailY = y - dy * lag;
      lastFrame = now;

      svg.style.transform = `translate3d(${x - center}px, ${y - center}px, 0)`;
      drop.setAttribute('cx', String(center + tailX - x));
      drop.setAttribute('cy', String(center + tailY - y));
      svg.style.opacity = '1';
      frame = remaining ? requestAnimationFrame(draw) : 0;
    };

    const move = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (!enabled.matches || pointerType !== 'mouse') {
        hide();
        return;
      }
      if (active && x === clientX && y === clientY) return;

      x = clientX;
      y = clientY;
      if (!active) {
        tailX = x;
        tailY = y;
        active = true;
      }
      if (!frame) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
      hide();
    };
  }, []);

  return (
    <svg ref={svgRef} aria-hidden="true" className="cursor-trail pointer-events-none" width={center * 2} height={center * 2}>
      <defs>
        <filter id={filterId} filterUnits="userSpaceOnUse" x="0" y="0" width={center * 2} height={center * 2}>
          <feGaussianBlur stdDeviation="5" />
          {/* Sharpen the blurred alpha so nearby circles form one liquid shape. */}
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 20 -9" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <circle cx={center} cy={center} r="20" />
        <circle ref={dropRef} cx={center} cy={center} r="13" />
      </g>
    </svg>
  );
}
