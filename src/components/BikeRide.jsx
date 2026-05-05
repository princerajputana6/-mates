'use client';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useRef, useState } from 'react';
import { Gauge, MapPin, Mountain, Wind } from 'lucide-react';

/**
 * Cinematic scrollytelling section.
 * One sticky stage. As you scroll vertically, layered images cross-fade
 * with clip-path reveals, captions snap in/out, and a HUD updates in real-time.
 */

const stages = [
  {
    img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1920&q=80&auto=format',
    eyebrow: 'KM 042',
    title: 'Where the asphalt ends.',
    body: 'The map runs out. The story begins. We chart trips on roads that cartographers forgot.',
  },
  {
    img: 'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=1920&q=80&auto=format',
    eyebrow: 'KM 187',
    title: 'Cut through the silence.',
    body: 'Engine off, helmet down. A switchback at golden hour you will think about for a decade.',
  },
  {
    img: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1920&q=80&auto=format',
    eyebrow: 'KM 312',
    title: 'Sleep beneath weather.',
    body: 'High-altitude camps, hot meals, mechanics on call. We sweat the details so you cruise the ridge.',
  },
  {
    img: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=1920&q=80&auto=format',
    eyebrow: 'KM 504',
    title: 'Turn around. Keep going.',
    body: 'Every सफ़रmates route loops back richer. Riders leave as friends, return as family.',
  },
];

export default function BikeRide() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  const [speed, setSpeed] = useState(0);

  // HUD: derived odometer/speed/altitude
  const km = useTransform(scrollYProgress, [0, 1], [42, 504]);
  const altitude = useTransform(scrollYProgress, [0, 1], [820, 4280]);
  const heading = useTransform(scrollYProgress, [0, 1], [12, 358]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(stages.length - 1, Math.floor(v * stages.length));
    setActive(idx);
    setSpeed(60 + Math.round(Math.sin(v * Math.PI * 2) * 30 + Math.random() * 12));
  });

  // global pan / scale for the whole image stack
  const stackY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const stackScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);

  // mask grows as scroll progresses inside each stage
  return (
    <section ref={ref} id="ride" className="relative h-[420vh] w-full bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layered images with cross-fade clip reveals */}
        <motion.div style={{ y: stackY, scale: stackScale }} className="absolute inset-0">
          {stages.map((s, i) => (
            <Layer key={s.img} src={s.img} index={i} active={active} />
          ))}
        </motion.div>

        {/* Cinematic vignette + film-grain */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(0,0,0,0.7)_100%)]" />
        <Grain />

        {/* Drawn route SVG over the scene */}
        <RouteLine progress={scrollYProgress} />

        {/* Top-right HUD */}
        <Hud km={km} altitude={altitude} heading={heading} speed={speed} />

        {/* Bottom dock — caption + counter */}
        <div className="absolute inset-x-0 bottom-0 px-6 md:px-12 pb-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end gap-8">
            <Caption stage={stages[active]} index={active} />
            <Stepper count={stages.length} index={active} />
          </div>
        </div>

        {/* Top-left section anchor */}
        <div className="absolute top-8 left-8 flex items-center gap-3 text-sand/80">
          <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
          <span className="eyebrow">live route · the journey</span>
        </div>
      </div>
    </section>
  );
}

function Layer({ src, index, active }) {
  const isActive = index === active;
  const isPast = index < active;

  return (
    <motion.div
      className="absolute inset-0"
      initial={false}
      animate={{
        clipPath: isActive
          ? 'inset(0% 0% 0% 0%)'
          : isPast
          ? 'inset(0% 0% 100% 0%)'
          : 'inset(100% 0% 0% 0%)',
        scale: isActive ? 1 : 1.08,
      }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
    </motion.div>
  );
}

function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.7'/></svg>\")",
      }}
    />
  );
}

function RouteLine({ progress }) {
  const pathLength = useTransform(progress, [0, 1], [0, 1]);
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full pointer-events-none"
    >
      <defs>
        <linearGradient id="route" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff7a18" />
          <stop offset="100%" stopColor="#7cc5ff" />
        </linearGradient>
      </defs>
      <motion.path
        d="M50 520 C 250 380, 380 540, 540 360 S 820 180, 1000 240 S 1180 80, 1180 80"
        fill="none"
        stroke="url(#route)"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ pathLength, opacity: 0.85 }}
      />
    </svg>
  );
}

function Hud({ km, altitude, heading, speed }) {
  return (
    <div className="absolute top-8 right-8 flex flex-col gap-3 text-sand/90">
      <Tile icon={Gauge} label="speed" value={`${speed} km/h`} />
      <Tile icon={Mountain} label="altitude">
        <motion.span>{useReadout(altitude, (n) => `${Math.round(n)} m`)}</motion.span>
      </Tile>
      <Tile icon={MapPin} label="odometer">
        <motion.span>{useReadout(km, (n) => `${n.toFixed(1)} km`)}</motion.span>
      </Tile>
      <Tile icon={Wind} label="heading">
        <motion.span>{useReadout(heading, (n) => `${Math.round(n)}°`)}</motion.span>
      </Tile>
    </div>
  );
}

function Tile({ icon: Icon, label, value, children }) {
  return (
    <div className="glass !rounded-xl px-4 py-2 flex items-center gap-3 min-w-[180px]">
      <Icon className="h-4 w-4 text-ember" />
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.25em] text-sand/50">{label}</span>
        <span className="font-mono text-sm">{value ?? children}</span>
      </div>
    </div>
  );
}

// Hook that returns a live-updating string from a motion value
function useReadout(motionValue, formatter) {
  const [v, setV] = useState(formatter(motionValue.get()));
  useMotionValueEvent(motionValue, 'change', (latest) => setV(formatter(latest)));
  return v;
}

function Caption({ stage, index }) {
  return (
    <motion.div
      key={stage.title}
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="max-w-2xl"
    >
      <span className="eyebrow">{stage.eyebrow}</span>
      <h3 className="font-display text-5xl md:text-7xl leading-[1.05] mt-3">
        {stage.title.split(' ').map((w, i) => (
          <motion.span
            key={`${index}-${i}`}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ delay: i * 0.06, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="inline-block mr-3"
          >
            {w === 'Endless' || w === 'Cut' || w === 'around.' ? (
              <span className="gradient-text italic">{w}</span>
            ) : (
              w
            )}
          </motion.span>
        ))}
      </h3>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-4 text-sand/80 max-w-lg"
      >
        {stage.body}
      </motion.p>
    </motion.div>
  );
}

function Stepper({ count, index }) {
  return (
    <div className="flex items-center gap-3 self-end ml-auto">
      <span className="font-mono text-sm text-sand/60">
        {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
      </span>
      <div className="flex gap-1.5">
        {Array.from({ length: count }).map((_, i) => (
          <span
            key={i}
            className={`h-[2px] transition-all duration-500 ${
              i <= index ? 'w-12 bg-ember' : 'w-6 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
