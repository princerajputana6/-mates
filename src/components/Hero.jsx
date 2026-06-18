'use client';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Parallax layers — each moves at different speed
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.3]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.65, 0.95]);
  const titleY = useTransform(scrollYProgress, [0, 0.8], ['0%', '-35%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 0.7], ['0%', '-20%']);

  const springY = useSpring(titleY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const tryPlay = () => v.play().catch(() => {});
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener('canplay', tryPlay, { once: true });
    return () => v.removeEventListener('canplay', tryPlay);
  }, []);

  const words1 = ['TRAVEL', 'THAT'];
  const words2 = ['FEELS', 'EXTRAORDINARY'];

  return (
    <section ref={ref} id="home" className="relative h-screen w-full overflow-hidden">

      {/* Video — deep parallax */}
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 z-0 origin-center will-change-transform"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/hero.mp4"
          poster="/images/hero-poster.jpg"
          autoPlay loop muted defaultMuted playsInline preload="auto"
          aria-hidden="true"
        />
      </motion.div>

      {/* Cinematic gradient overlay — parallax */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)' }}
      />

      {/* Floating gold dust particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute z-[3] rounded-full pointer-events-none"
          style={{
            width: `${2 + i}px`, height: `${2 + i}px`,
            background: '#C5A46D',
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 20}%`,
            opacity: 0.3,
          }}
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}

      {/* HERO COPY */}
      <motion.div
        style={{ y: springY, opacity: titleOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6 will-change-transform"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="mb-8 flex items-center gap-4"
        >
          <div className="h-px w-12" style={{ background: 'rgba(197,164,109,0.5)' }} />
          <span className="eyebrow tracking-[0.5em]">Luxury Travel Experiences</span>
          <div className="h-px w-12" style={{ background: 'rgba(197,164,109,0.5)' }} />
        </motion.div>

        {/* Line 1 — word-by-word clip reveal */}
        <div className="flex gap-[0.4em]">
          {words1.map((word, i) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease }}
                className="font-display block"
                style={{ fontSize: 'clamp(52px, 10vw, 100px)', fontWeight: 500, color: '#F5F5F5', letterSpacing: '0.06em', lineHeight: 1 }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Line 2 — gold, staggered */}
        <div className="flex gap-[0.4em] mt-1">
          {words2.map((word, i) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.6 + i * 0.14, ease }}
                className="font-display block"
                style={{ fontSize: 'clamp(52px, 10vw, 100px)', fontWeight: 500, color: '#C5A46D', letterSpacing: '0.06em', lineHeight: 1 }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease }}
          className="mt-6 h-px w-24 origin-left"
          style={{ background: 'linear-gradient(90deg, #C5A46D, transparent)' }}
        />

        {/* Subtitle — slides up, different timing */}
        <motion.p
          style={{ y: subtitleY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0, ease }}
          className="mt-6 max-w-xl text-base md:text-lg font-light"
          style={{ color: 'rgba(245,245,245,0.7)', letterSpacing: '0.02em', lineHeight: 1.8 }}
        >
          Luxury journeys crafted for explorers who seek experiences, not itineraries.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
        >
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(197,164,109,0.35)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium tracking-widest uppercase transition-colors duration-300"
            style={{
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#F5F5F5',
              letterSpacing: '0.15em',
            }}
          >
            Start Your Journey
            <ArrowRight className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="#story"
            whileHover={{ color: '#C5A46D' }}
            className="text-sm font-light tracking-widest uppercase transition-colors duration-300"
            style={{ color: 'rgba(245,245,245,0.5)', letterSpacing: '0.12em' }}
          >
            Discover More ↓
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.55em] uppercase" style={{ color: 'rgba(245,245,245,0.35)' }}>scroll</span>
          <div className="relative h-12 w-[1px] overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ background: 'linear-gradient(to bottom, #C5A46D, transparent)' }}
              animate={{ height: ['0%', '100%', '0%'], top: ['0%', '0%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
