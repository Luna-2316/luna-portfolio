import { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { useDesktop } from '../hooks/useMedia';
import { EASE, RevealText } from './fx';
import ProjectCard from './ProjectCard';

/**
 * ORIGINALS — on desktop the section pins and scrolls sideways like a title sequence.
 * On touch-sized screens it becomes a native horizontal swipe rail.
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  const desktop = useDesktop();
  // On desktop, vertical wheel/trackpad scrolling drives the pinned horizontal sequence.
  // On touch-sized viewports, keep a native horizontal swipe rail.
  return desktop ? <PinnedOriginals onOpen={onOpen} /> : <RailOriginals onOpen={onOpen} />;
}

function Intro() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[34vw]">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {projects.length} Originals · {projects[0].year}
      </p>
      <RevealText as="h2" text="ORIGINALS" className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone" />
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
        A selection of ideas, experiments and products in progress. Open a title to explore the thinking behind it.
      </p>
      <p className="mt-6 hidden text-xs tracking-[0.24em] text-smoke lg:block">SCROLL TO BROWSE →</p>
    </div>
  );
}

function Outro() {
  return (
    <a
      href={profile.links.github || '#contact'}
      target="_blank"
      rel="noreferrer"
      data-cursor="link"
      className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↗</span>
      <span className="font-display text-3xl tracking-wide text-bone">More in Progress</span>
      <span className="text-xs text-mist">New ideas are always taking shape</span>
    </a>
  );
}

function PinnedOriginals({ onOpen }: { onOpen: (p: Project) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const progress = useMotionValue(0);
  const distanceRef = useRef(0);

  useLayoutEffect(() => {
    let disposed = false;
    let measureFrame = 0;

    const updateFromScroll = () => {
      const section = wrap.current;
      const viewportEl = viewport.current;
      if (!section || !viewportEl) return;

      // The wrapper's extra height is exactly the horizontal travel distance.
      // While its top moves from 0 to -distance, the sticky viewport stays pinned.
      const distance = distanceRef.current;
      const top = section.getBoundingClientRect().top;
      const p = distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
      x.set(-p * distance);
      progress.set(p);
    };

    const measure = () => {
      if (disposed) return;
      const section = wrap.current;
      const viewportEl = viewport.current;
      const trackEl = track.current;
      if (!section || !viewportEl || !trackEl) return;

      const viewportWidth = viewportEl.clientWidth || document.documentElement.clientWidth;
      const viewportHeight = viewportEl.clientHeight || window.innerHeight;
      const distance = Math.max(0, trackEl.scrollWidth - viewportWidth);
      distanceRef.current = distance;
      section.style.height = `${viewportHeight + distance}px`;
      updateFromScroll();
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    };

    // Measure after layout and again if fonts/images/content or viewport dimensions change.
    measure();
    const observer = new ResizeObserver(scheduleMeasure);
    if (track.current) observer.observe(track.current);
    if (viewport.current) observer.observe(viewport.current);
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    document.fonts?.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      observer.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('scroll', updateFromScroll);
    };
  }, [progress, x]);

  return (
    <div ref={wrap} style={{ height: '100vh' }} className="relative">
      <div ref={viewport} className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]" />
        <motion.div ref={track} style={{ x }} className="gutter relative flex w-max max-w-none items-center gap-8 pr-[12vw]" data-cursor="drag">
          <Intro />
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
          ))}
          <Outro />
        </motion.div>
        <div className="gutter absolute inset-x-0 bottom-8 flex items-center gap-4">
          <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">ORIGINALS</span>
          <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/10">
            <motion.div className="h-full origin-left bg-crimson" style={{ scaleX: progress }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function RailOriginals({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="py-6">
      <div className="gutter mb-6">
        <Intro />
      </div>
      <motion.div
        className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
        <Outro />
      </motion.div>
    </div>
  );
}
