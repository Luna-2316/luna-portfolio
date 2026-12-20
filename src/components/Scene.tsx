import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTrackProgress } from '../hooks/sectionProgress';

/**
 * A section of the series. Fades up out of black with a short blur-to-focus,
 * and reports viewing progress for the Continue Exploring row.
 */
export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.55'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  // A transformed ancestor can interfere with position: sticky. Keep the pinned
  // Originals scene opacity-only so its horizontal sequence can stay fixed.
  const sceneStyle = id === 'originals' ? { opacity } : { opacity, scale };

  return (
    <motion.section id={id} ref={ref} style={sceneStyle} className={`relative scroll-mt-16 py-16 sm:py-24 ${className}`}>
      {children}
    </motion.section>
  );
}
