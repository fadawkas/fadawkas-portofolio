import { useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectCarouselProps {
  images: string[];
  projectName: string;
}

export function ProjectCarousel({ images, projectName }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;

    const diffX = touchStart.current.x - e.changedTouches[0].clientX;
    const diffY = touchStart.current.y - e.changedTouches[0].clientY;
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) nextImage();
      else prevImage();
    }
    touchStart.current = null;
  };

  return (
    <div role="region" aria-label={`${projectName} screenshots`}>
      <figure>
        <div
          className="relative aspect-video touch-pan-y overflow-hidden rounded-xl border border-black/10 bg-gray-100 dark:border-white/15 dark:bg-dark-bg"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          {/* Start loading every screenshot when the dialog opens, not on navigation. */}
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${projectName} screenshot ${index + 1}`}
              aria-hidden={index !== currentIndex}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-150 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3 pt-2 text-xs text-gray-600 dark:text-gray-300">
          <span aria-live="polite" aria-atomic="true" className="tabular-nums">Image {currentIndex + 1} of {images.length}</span>
          {images.length > 1 && (
            <div className="flex items-center">
              <button type="button" onClick={prevImage} aria-label={`Previous ${projectName} screenshot`}
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10">
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              {images.map((_, index) => (
                <button type="button" key={index} onClick={() => setCurrentIndex(index)}
                  aria-label={`Show ${projectName} screenshot ${index + 1}`} aria-pressed={index === currentIndex}
                  className="grid h-11 w-8 place-items-center rounded-full">
                  <span aria-hidden="true" className={`h-1.5 rounded-full ${index === currentIndex ? 'w-4 bg-notion-black dark:bg-white' : 'w-1.5 bg-gray-500 dark:bg-gray-400'}`} />
                </button>
              ))}
              <button type="button" onClick={nextImage} aria-label={`Next ${projectName} screenshot`}
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10">
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
