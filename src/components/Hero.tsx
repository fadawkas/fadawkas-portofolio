import { ArrowDown, Download, MapPin } from 'lucide-react';
import fadawkasImg from '../assets/Fadawkas.jpeg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CursorGrid } from './motion/CursorGrid';

export function Hero() {
  const reduced = useReducedMotion();
  const handleScrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative isolate pt-24 pb-12 lg:pb-16">
        <CursorGrid />
        <div className="relative isolate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-16 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.8fr)] xl:grid-cols-[minmax(0,1fr)_auto] gap-10 xl:gap-20 items-center">
          <div className="relative z-10 space-y-6 order-1">
            <p className="text-base text-gray-700 dark:text-gray-300">Hey, Fadawkas here.</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-notion-black dark:text-white">
              <span className="block italic font-serif">AI Engineer</span>
              <span className="block text-gray-700 dark:text-gray-300">&amp; Full-Stack</span>
              <span className="block">Developer</span>
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-md leading-relaxed text-justify">
              Full-stack applications, backend services, and applied AI—from designing APIs and integrating AI workflows to deploying and maintaining systems in production.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Tangerang Selatan, Indonesia</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <button
                type="button"
                onClick={handleScrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-notion-black font-semibold rounded-full transition-colors"
              >
                View Projects <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="/Fadawkas_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-transparent text-notion-black dark:text-white font-semibold rounded-full border border-gray-300 dark:border-white/30 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center order-2">
            <div className="relative rounded-full border border-gray-300 dark:border-white/20 p-1">
              <div className="portrait-halo" aria-hidden="true">
                <div className="portrait-halo-inner" />
              </div>
              <div className="w-56 h-56 sm:w-72 sm:h-72 xl:w-96 xl:h-96 rounded-full overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800">
                <img
                  src={fadawkasImg}
                  alt="Muhammad Fadawkas Oemarki"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 lg:pb-16">
        <div className="pt-8 border-t border-gray-200 dark:border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-6">
            <div>
              <h2 className="text-base font-semibold text-notion-black dark:text-white mb-2">AI Engineering</h2>
              <p className="max-w-lg text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                LLM applications, retrieval-augmented generation (RAG), and tool-calling agents for workflow automation and real-time voice.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-notion-black dark:text-white mb-2">Full-Stack Development</h2>
              <p className="max-w-lg text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Complete web applications, spanning responsive interfaces, REST APIs, authentication, databases, and background processing.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-notion-black dark:text-white mb-2">Infrastructure &amp; Deployment</h2>
              <p className="max-w-lg text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Containerized services, infrastructure monitoring, and staging and production environments for testing, deployment, and ongoing maintenance.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-notion-black dark:text-white mb-2">Applied Research</h2>
              <p className="max-w-lg text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Applied machine learning and model evaluation. Research on rainfall classification for flood-risk assessment earned Best Paper and Best Presenter at SENAMIKA 2024.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
