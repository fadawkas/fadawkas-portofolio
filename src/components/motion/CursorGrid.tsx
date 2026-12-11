import { useEffect, useRef } from 'react';

export function CursorGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const area = grid?.parentElement;
    if (!grid || !area || typeof Element.prototype.animate !== 'function') return;

    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const cellSize = parseFloat(getComputedStyle(grid).getPropertyValue('--cursor-grid-cell'));
    if (!(cellSize > 0)) return;
    const radius = 140;
    const hold = 120;
    const duration = 500;
    const cells = new Map<string, { element: HTMLSpanElement; fade: Animation; opacity: number }>();

    const clear = () => {
      for (const { fade, element } of cells.values()) {
        fade.cancel();
        element.remove();
      }
      cells.clear();
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') return;
      const { left, top, width, height } = grid.getBoundingClientRect();
      const x = event.clientX - left;
      const y = event.clientY - top;
      if (x < 0 || x >= width || y < 0 || y >= height) return;

      const lastCol = Math.min(Math.ceil(width / cellSize) - 1, Math.floor((x + radius) / cellSize));
      const lastRow = Math.min(Math.ceil(height / cellSize) - 1, Math.floor((y + radius) / cellSize));
      for (let row = Math.max(0, Math.floor((y - radius) / cellSize)); row <= lastRow; row++) {
        for (let col = Math.max(0, Math.floor((x - radius) / cellSize)); col <= lastCol; col++) {
          const distance = Math.hypot(x - (col + 0.5) * cellSize, y - (row + 0.5) * cellSize);
          if (distance >= radius) continue;
          const strength = (1 - distance / radius) ** 2;
          if (strength < 0.02) continue;

          const key = `${col},${row}`;
          const previous = cells.get(key);
          const element = previous?.element ?? document.createElement('span');
          const elapsed = Number(previous?.fade.currentTime ?? 0);
          const remaining = 1 - Math.min(1, Math.max(0, elapsed - hold) / duration);
          const opacity = Math.max(strength, (previous?.opacity ?? 0) * remaining);
          previous?.fade.cancel();
          if (!previous) {
            element.className = 'cursor-grid__cell';
            element.style.left = `${col * cellSize}px`;
            element.style.top = `${row * cellSize}px`;
            grid.append(element);
          }
          const fade = element.animate([{ opacity }, { opacity: 0 }], { delay: hold, duration, fill: 'both' });
          cells.set(key, { element, fade, opacity });
          fade.onfinish = () => {
            if (cells.get(key)?.fade !== fade) return;
            element.remove();
            cells.delete(key);
          };
        }
      }
    };

    area.addEventListener('pointermove', move, { passive: true });
    enabled.addEventListener('change', clear);
    return () => {
      area.removeEventListener('pointermove', move);
      enabled.removeEventListener('change', clear);
      clear();
    };
  }, []);

  return <div ref={gridRef} className="cursor-grid" aria-hidden="true" />;
}
