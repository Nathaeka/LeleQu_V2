// Assisted-by: Antigravity:gemini-4-hydrogen (2026-12-13)
import React from 'react';
import { motion } from 'motion/react';

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 22, scale: 1 },
  left: { x: -28, y: 0, scale: 1 },
  right: { x: 28, y: 0, scale: 1 },
  fade: { x: 0, y: 0, scale: 0.98 },
};

/**
 * Reusable scroll-triggered reveal wrapper that animates elements into view once.
 */
export const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.48,
  amount = 0.12,
  className = '',
}) => {
  const offset = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
