import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { viewerProfiles, type ProfileId } from '../data/portfolio';
import { ProfileAvatar } from './ProfileSelector';
import { EASE } from './fx';

type Props = {
  profileId: ProfileId;
  onSwitch: (id: ProfileId) => void;
  onOpenChange?: (open: boolean) => void;
};

type MenuPosition = { top: number; left: number };

/** One shared profile switcher used by the cinematic Explore navbar and all focused profiles. */
export default function ProfileSwitcher({ profileId, onSwitch, onOpenChange }: Props) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition>({ top: 88, left: 24 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const current = viewerProfiles.find((profile) => profile.id === profileId)!;

  const changeOpen = useCallback((next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  }, [onOpenChange]);

  const updatePosition = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const panelWidth = Math.min(240, window.innerWidth - 24);
    const panelHeight = Math.min(284, window.innerHeight - 24);
    let top = rect.bottom + 10;
    if (top + panelHeight > window.innerHeight - 12) {
      top = Math.max(12, rect.top - panelHeight - 10);
    }
    const left = Math.max(12, Math.min(rect.right - panelWidth, window.innerWidth - panelWidth - 12));
    setPosition({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!triggerRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        changeOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        changeOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onViewportChange = () => updatePosition();
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
    };
  }, [open, changeOpen, updatePosition]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => changeOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Viewing as ${current.name}. Switch profile`}
        className="relative z-[1] flex items-center gap-2 rounded-md p-1 text-bone transition hover:bg-white/[.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <ProfileAvatar id={profileId} size="sm" />
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-[10px] text-mist">▼</motion.span>
      </button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuRef}
              role="menu"
              aria-label="Switch experience"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EASE }}
              style={{ top: position.top, left: position.left }}
              className="fixed z-[9998] w-[min(15rem,calc(100vw-1.5rem))] max-h-[min(18rem,calc(100dvh-1.5rem))] overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#111318]/[.98] p-2 shadow-[0_20px_70px_rgba(0,0,0,.65)] backdrop-blur-2xl"
            >
              <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[0.24em] text-smoke">WHO&apos;S WATCHING?</p>
              {viewerProfiles.map((profile) => (
                <button
                  key={profile.id}
                  role="menuitem"
                  type="button"
                  onClick={() => {
                    changeOpen(false);
                    if (profile.id !== profileId) onSwitch(profile.id);
                  }}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-white/[.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${profile.id === profileId ? 'bg-white/[.07]' : ''}`}
                >
                  <ProfileAvatar id={profile.id} size="sm" />
                  <span className="min-w-0">
                    <span className="block text-sm text-bone">{profile.name}</span>
                    <span className="block text-[11px] leading-snug text-smoke">{profile.blurb}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
