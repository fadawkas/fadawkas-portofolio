import { useCallback, useRef, useState } from 'react';
import { projects, Project } from '../data/projects';
import { ProjectShowcase } from './ProjectShowcase';
import { ProjectDetailsDialog } from './ProjectDetailsDialog';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  const handleViewDetails = useCallback((project: Project, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setSelectedProject(project);
    setIsDialogOpen(true);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setIsDialogOpen(false);
  }, []);

  return (
    <section id="projects" className="py-16 lg:py-24 bg-light-card dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 lg:mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold uppercase tracking-tight text-notion-black dark:text-white mb-4">Projects</h2>
          <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            A curated set of projects across full-stack development, applied technology, and AI,
            blending technical depth with practical, real-world solutions.
          </p>
        </div>
        <ProjectShowcase projects={projects} onViewDetails={handleViewDetails} />
      </div>
      <ProjectDetailsDialog project={selectedProject} isOpen={isDialogOpen} onClose={handleCloseDialog} openerRef={openerRef} />
    </section>
  );
}
