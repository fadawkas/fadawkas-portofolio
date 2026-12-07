import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectShowcaseProps {
  projects: Project[];
  onViewDetails: (project: Project, opener: HTMLButtonElement) => void;
}

export function ProjectShowcase({ projects, onViewDetails }: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const didPan = useRef(false);
  const reduced = useReducedMotion();
  const count = projects.length;
  if (!count) return null;

  const wrap = (index: number) => (index + count) % count;
  const move = (direction: number) => setActiveIndex((index) => wrap(index + direction));
  const active = projects[activeIndex];
  const offsets = count > 2 ? [-1, 0, 1] : count === 2 ? [0, 1] : [0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Project showcase"
      onKeyDown={(event) => {
        if (count < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const direction = event.key === 'ArrowLeft' ? -1 : 1;
        if (event.target instanceof HTMLButtonElement && event.target.classList.contains('project-showcase-preview')) {
          const offset = count === 2 ? 1 : direction;
          // The incoming slide keeps its button as it moves to the center.
          event.target.closest('.project-showcase-stage')
            ?.querySelector<HTMLButtonElement>(`[data-offset="${offset}"] .project-showcase-preview`)
            ?.focus({ preventScroll: true });
        }
        move(direction);
      }}
    >
      <motion.div
        className="project-showcase-stage"
        onPointerDownCapture={() => { didPan.current = false; }}
        onClickCapture={(event) => {
          if (event.detail && didPan.current) event.stopPropagation();
        }}
        onPan={(_, { offset }) => {
          if (Math.abs(offset.x) > 12 && Math.abs(offset.x) > Math.abs(offset.y)) didPan.current = true;
        }}
        onPanEnd={(_, { offset }) => {
          if (count > 1 && Math.abs(offset.x) > 40 && Math.abs(offset.x) > Math.abs(offset.y)) {
            didPan.current = true;
            move(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        {offsets.map((offset) => {
          const index = wrap(activeIndex + offset);
          const project = projects[index];
          return (
            <motion.div
              key={project.id}
              className="project-showcase-slide"
              data-offset={offset}
              initial={false}
              animate={{ x: `${offset * 88}%`, rotateY: offset * -22, scale: offset ? 0.88 : 1 }}
              transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={project.images[0]} alt={offset ? '' : `${project.name} screenshot`} draggable={false}
                loading={offset ? 'lazy' : 'eager'} decoding="async" />
              <button type="button" className="project-showcase-preview" tabIndex={offset === 0 ? 0 : -1}
                aria-label={offset === 0 ? `Open case study: ${project.name}` : `Show ${project.name}`}
                aria-haspopup={offset === 0 ? 'dialog' : undefined}
                onClick={(event) => {
                  if (offset === 0) onViewDetails(project, event.currentTarget);
                  else setActiveIndex(index);
                }} />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-5 flex items-center justify-between border-b border-light-border pb-4 dark:border-white/15">
        <p className="text-sm tabular-nums text-gray-600 dark:text-gray-300" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{active.name}, project {activeIndex + 1} of {count}</span>
          <span aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
        </p>
        {count > 1 && <div className="flex gap-2">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)} className="project-showcase-arrow">
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next project" onClick={() => move(1)} className="project-showcase-arrow">
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>}
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="min-w-0 max-w-[65ch]">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300">{active.category}</p>
          <h3 className="text-2xl font-semibold tracking-tight text-notion-black dark:text-white sm:text-4xl">{active.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">{active.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button type="button" onClick={(event) => onViewDetails(active, event.currentTarget)} aria-label={`View case study: ${active.name}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-notion-black hover:bg-accent-hover">
            View case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
          {active.links.github && (
            <a href={active.links.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${active.name}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-notion-black underline-offset-4 hover:underline dark:text-white">
              <Github aria-hidden="true" className="h-4 w-4" /> GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
