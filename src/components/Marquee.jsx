'use client';
import { motion } from 'framer-motion';

const phrases = ['ride free', 'chase sunsets', 'sleep under stars', 'no map needed', 'go slow'];

export default function Marquee() {
  return (
    <div className="relative py-10 border-y border-white/10 overflow-hidden bg-ink/40">
      <motion.div
        className="flex gap-16 whitespace-nowrap font-display text-5xl md:text-7xl text-sand/30"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
      >
        {[...phrases, ...phrases, ...phrases, ...phrases].map((p, i) => (
          <span key={i} className="flex items-center gap-16">
            {p}
            <span className="text-ember">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
