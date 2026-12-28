'use client';

import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from 'react';

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * Progressive scroll reveal that never hides SSR HTML at opacity: 0.
 * Content remains readable without JS or before hydration; below-the-fold
 * blocks animate smoothly into focus as the user scrolls.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'ssr' | 'armed' | 'shown'>('ssr');

  useEffect(() => {
    if (reduced) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    // Already within or above current viewport -> keep immediately visible
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    const armFrame = window.requestAnimationFrame(() => {
      setPhase('armed');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase('shown');
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(armFrame);
      observer.disconnect();
    };
  }, [reduced]);

  const animateState =
    phase === 'armed'
      ? { y: yOffset }
      : { y: 0 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={animateState}
      transition={
        phase === 'armed'
          ? { duration: 0 }
          : { duration: 0.68, delay, ease: EXPO_OUT }
      }
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile magnetic wrapper for primary calls to action.
 * Responds only to fine mouse pointers and stays inert on touch or reduced-motion.
 */
export function MagneticAction({
  children,
  className = '',
  strength = 0.18,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.4 });

  const handleMove = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-8, Math.min(8, dx * strength)));
    rawY.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      className={`magnetic-wrap ${className}`.trim()}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.span>
  );
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  external = false,
  download = false,
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'oxide';
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  const baseClass = `btn-action btn-${variant} ${className}`.trim();

  if (external || download || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <MagneticAction>
        <a
          href={href}
          className={baseClass}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          download={download || undefined}
        >
          {children}
        </a>
      </MagneticAction>
    );
  }

  return (
    <MagneticAction>
      <Link href={href} className={baseClass}>
        {children}
      </Link>
    </MagneticAction>
  );
}
