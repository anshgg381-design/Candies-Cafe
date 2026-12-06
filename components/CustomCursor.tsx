'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { CursorVariant, resolveCursorVariant } from '@/lib/cafe-logic';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const enableTimer = setTimeout(() => {
      setEnabled(true);
      document.documentElement.classList.add('has-custom-cursor');
    }, 0);

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const isTextInput = Boolean(
        target.closest('input, textarea, [contenteditable="true"], select')
      );
      const isMediaCard = Boolean(
        target.closest('#gallery figure button, #instagram article button, [data-cursor="view"]')
      );
      const isInteractive = Boolean(
        target.closest('a, button, [role="button"], [role="tab"], label')
      );

      setVariant(resolveCursorVariant({ isTextInput, isMediaCard, isInteractive }));
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      clearTimeout(enableTimer);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isHiddenForText = variant === 'text';
  const ringSize = variant === 'view' ? 74 : variant === 'pointer' ? 52 : 34;
  const ringOpacity = !visible || isHiddenForText ? 0 : 1;

  return (
    <div
      data-testid="custom-cursor"
      data-variant={variant}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
    >
      {/* Trailing Spring Ring / Editorial "VIEW" Badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: ringOpacity,
          scale: pressed ? 0.84 : 1,
          backgroundColor:
            variant === 'view'
              ? 'rgba(252, 56, 69, 0.94)'
              : variant === 'pointer'
                ? 'rgba(252, 56, 69, 0.14)'
                : 'rgba(232, 213, 56, 0.04)',
          borderColor:
            variant === 'view'
              ? '#FFFFFF'
              : variant === 'pointer'
                ? '#FC3845'
                : '#E8D538',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-[1.5px] shadow-[0_4px_18px_rgba(103,36,43,0.18)]"
      >
        {variant === 'view' && (
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]">
            VIEW
          </span>
        )}
      </motion.div>

      {/* Instant Center Dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: variant === 'view' ? 0 : variant === 'pointer' ? 7 : 10,
          height: variant === 'view' ? 0 : variant === 'pointer' ? 7 : 10,
          opacity: !visible || isHiddenForText || variant === 'view' ? 0 : 1,
          scale: pressed ? 0.72 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 rounded-full bg-[#FC3845] ring-[1.5px] ring-[#FFFFFF] shadow-sm"
      />
    </div>
  );
}
