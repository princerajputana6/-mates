'use client';
import { motion } from 'framer-motion';

const phrases = ['Extraordinary Journeys', 'Luxury Travel', 'Premium Experiences', 'Crafted With Passion', 'Unforgettable Moments'];

export default function Marquee() {
  return (
    <div
      className="relative py-8 overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <motion.div
        className="flex gap-16 whitespace-nowrap font-display"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
        style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: 'rgba(245,245,245,0.12)', fontWeight: 500 }}
      >
        {[...phrases, ...phrases, ...phrases, ...phrases].map((p, i) => (
          <span key={i} className="flex items-center gap-16">
            {p}
            <span style={{ color: '#C5A46D', opacity: 0.6 }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
