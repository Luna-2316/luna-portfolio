import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useFinePointer } from '../hooks/useMedia';
import type { ProfileId } from '../data/portfolio';

const TINTS: Record<Exclude<ProfileId, 'sushmita'>, string> = {
  recruiter: 'rgba(56,189,248,.105)',
  developer: 'rgba(52,211,153,.09)',
  creative: 'rgba(251,191,36,.09)',
};

/** A subtle viewport-wide light that follows the pointer on focused profiles only. */
export default function PagePointerGlow({ profileId }: { profileId: Exclude<ProfileId, 'sushmita'> }) {
  const finePointer = useFinePointer();
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const smoothX = useSpring(x, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 110, damping: 24, mass: 0.5 });
  const background = useTransform(
    [smoothX, smoothY],
    ([px, py]) => `radial-gradient(560px circle at ${px}px ${py}px, ${TINTS[profileId]}, transparent 72%)`,
  );

  useEffect(() => {
    if (!finePointer) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [finePointer, x, y]);

  if (!finePointer) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] mix-blend-screen"
      style={{ background, opacity: visible ? 1 : 0, transition: 'opacity 180ms ease' }}
    />
  );
}
