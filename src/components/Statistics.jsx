'use client';
import { motion, useInView, useMotionValue, useTransform, animate, useScroll } from 'framer-motion';
import { useEffect, useRef } from 'react';

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Travelers', icon: '✈' },
  { value: 50, suffix: '+', label: 'Destinations', icon: '🗺' },
  { value: 4.9, suffix: '★', label: 'Average Rating', decimal: true, icon: '✦' },
  { value: 100, suffix: '+', label: 'Premium Trips', icon: '◈' },
];

export default function Statistics() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      {/* Parallax bg stripe */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['-10%', '10%']) }}
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(135deg, rgba(197,164,109,0.03) 0%, transparent 50%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 overflow-hidden"
          style={{ border: '1px solid rgba(197,164,109,0.15)', borderRadius: '32px' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} total={stats.length} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatItem({ stat, index, total }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const displayVal = useTransform(count, (v) =>
    stat.decimal ? Number(v).toFixed(1) : Math.floor(v).toLocaleString()
  );

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, stat.value, { duration: 2.2, ease: 'easeOut' });
    return controls.stop;
  }, [isInView]);

  const isLast = index === total - 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ background: 'rgba(197,164,109,0.04)' }}
      className="relative flex flex-col items-center justify-center py-14 px-8 text-center transition-colors duration-300 cursor-default"
      style={{ borderRight: !isLast ? '1px solid rgba(197,164,109,0.1)' : undefined }}
    >
      {/* Animated value */}
      <div className="font-display font-medium mb-1" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#C5A46D', lineHeight: 1 }}>
        <motion.span>{displayVal}</motion.span>
        <span>{stat.suffix}</span>
      </div>

      <p className="text-xs tracking-[0.25em] uppercase mt-2" style={{ color: '#A8A8A8' }}>
        {stat.label}
      </p>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-none opacity-0"
        whileHover={{ opacity: 1 }}
        style={{ background: 'radial-gradient(circle at center, rgba(197,164,109,0.06), transparent 70%)' }}
      />
    </motion.div>
  );
}
