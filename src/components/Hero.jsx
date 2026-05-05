'use client';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Compass, Play, Navigation2, MapPin, Thermometer, Gauge } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const tryPlay = () => v.play().catch(() => {});
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener('canplay', tryPlay, { once: true });
    return () => v.removeEventListener('canplay', tryPlay);
  }, []);

  // Scroll-driven parallax
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.95]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse-tracking — every layer moves a different amount
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mx = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const my = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const tx1 = useTransform(mx, (v) => v * 20);
  const ty1 = useTransform(my, (v) => v * 20);
  const tx2 = useTransform(mx, (v) => v * -10);
  const ty2 = useTransform(my, (v) => v * -10);
  const rotX = useTransform(my, (v) => v * -6);
  const rotY = useTransform(mx, (v) => v * 6);

  // Cursor spotlight
  const cx = useMotionValue(50);
  const cy = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${cx}% ${cy}%, rgba(255,122,24,0.18), transparent 60%)`;

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    cx.set(((e.clientX - rect.left) / rect.width) * 100);
    cy.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <section
      ref={ref}
      id="home"
      onMouseMove={onMouseMove}
      className="relative h-screen w-full overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* Background video */}
      <motion.div style={{ y: videoY, scale: videoScale }} className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/hero.mp4"
          poster="/images/hero-poster.jpg"
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </motion.div>

      {/* Gradient overlays */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-[1] bg-gradient-to-b from-ink/40 via-ink/60 to-ink pointer-events-none"
      />
      {/* Cursor spotlight */}
      <motion.div style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-[2]" />
      {/* Scanline / grid mask */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Floating ornaments — react to mouse */}
      <motion.div
        style={{ x: tx1, y: ty1 }}
        aria-hidden
        className="absolute top-24 left-10 h-24 w-24 rounded-full bg-ember/30 blur-3xl"
      />
      <motion.div
        style={{ x: tx2, y: ty2 }}
        aria-hidden
        className="absolute bottom-32 right-12 h-40 w-40 rounded-full bg-sky/30 blur-3xl"
      />

      {/* Animated route SVG behind text */}
      <RouteDoodle />

      {/* HUD chips */}
      <HudChips />

      {/* Hero copy with 3D tilt + scroll fade */}
      <motion.div
        style={{
          y: titleY,
          opacity: titleOpacity,
          rotateX: rotX,
          rotateY: rotY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6"
      >
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="eyebrow mb-6 flex items-center gap-2"
        >
          <Compass className="h-4 w-4 animate-spin-slow" />
          <span className="font-deva not-italic text-sand/90">सफ़र</span>
          <span>mates travel co.</span>
        </motion.span>

        <h1 className="section-title max-w-5xl">
          <SplitReveal text="Ride beyond the" delay={0.25} />{' '}
          <ScrambleWord word="horizon" />,
          <br />
          <SplitReveal text="chase the open" delay={0.55} />{' '}
          <ScrambleWord word="road" delay={0.9} />.
        </h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-6 max-w-2xl text-base md:text-lg text-sand/80"
        >
          Curated motorbike expeditions, scenic bus journeys and once-in-a-lifetime
          escapes — designed for travelers who like the long way around.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.15 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a href="#booking" className="btn-primary group">
            Plan my trip
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#ride" className="btn-ghost">
            <Play className="h-4 w-4" /> Watch the ride
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-sand/60">
            <span className="text-[10px] tracking-[0.4em] uppercase">scroll</span>
            <motion.div
              className="h-10 w-[2px] bg-gradient-to-b from-ember to-transparent"
              animate={{ scaleY: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ transformOrigin: 'top' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ───────── helpers ───────── */

function SplitReveal({ text, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ delay, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#________ABCDEFGHJKLMNPQRSTUVWXYZ';

function ScrambleWord({ word, delay = 0.5 }) {
  const [out, setOut] = useState('');
  useEffect(() => {
    let mounted = true;
    let i = 0;
    const start = setTimeout(() => {
      const tick = () => {
        if (!mounted) return;
        i += 1;
        const reveal = Math.min(word.length, Math.floor(i / 2));
        const stable = word.slice(0, reveal);
        const noise = Array.from({ length: word.length - reveal })
          .map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
          .join('');
        setOut(stable + noise);
        if (reveal < word.length) requestAnimationFrame(tick);
        else setOut(word);
      };
      requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      mounted = false;
      clearTimeout(start);
    };
  }, [word, delay]);
  return <span className="gradient-text italic font-mono md:font-display">{out || ' '}</span>;
}

function RouteDoodle() {
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
      className="absolute inset-0 z-[4] h-full w-full opacity-40 pointer-events-none mix-blend-screen"
      aria-hidden
    >
      <defs>
        <linearGradient id="heroRoute" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff7a18" stopOpacity="0" />
          <stop offset="50%" stopColor="#ff7a18" />
          <stop offset="100%" stopColor="#7cc5ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M-20 480 C 200 360, 360 520, 540 380 S 820 220, 1040 300 S 1240 140, 1240 140"
        fill="none"
        stroke="url(#heroRoute)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 12"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1, strokeDashoffset: [0, -200] }}
        transition={{
          pathLength: { duration: 2.4, ease: 'easeInOut' },
          strokeDashoffset: { repeat: Infinity, duration: 6, ease: 'linear' },
        }}
      />
    </svg>
  );
}

function HudChips() {
  const chips = [
    { icon: Navigation2, label: '34.1526° N · 77.5770° E', side: 'tl' },
    { icon: Thermometer, label: '−4° C · clear', side: 'tr' },
    { icon: Gauge, label: '78 km/h', side: 'bl' },
    { icon: MapPin, label: 'Khardung La · Ladakh', side: 'br' },
  ];
  return (
    <>
      {chips.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 + i * 0.12, duration: 0.6 }}
          className={`absolute z-10 hidden md:flex items-center gap-2 glass !rounded-full px-4 py-2 text-xs text-sand/90 ${positions[c.side]}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
          <c.icon className="h-3.5 w-3.5 text-ember" />
          <span className="font-mono tracking-wider">{c.label}</span>
        </motion.div>
      ))}
    </>
  );
}

const positions = {
  tl: 'top-24 left-8',
  tr: 'top-24 right-8',
  bl: 'bottom-24 left-8',
  br: 'bottom-24 right-8',
};
