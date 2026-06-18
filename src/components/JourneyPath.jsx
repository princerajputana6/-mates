'use client';
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const stops = [
  { x: 8, y: 72, name: 'Delhi', desc: 'Your journey begins', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=300&q=70' },
  { x: 22, y: 48, name: 'Manali', desc: 'Gateway to the Himalayas', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=300&q=70' },
  { x: 38, y: 32, name: 'Spiti Valley', desc: 'Cold desert silence', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=300&q=70' },
  { x: 55, y: 20, name: 'Leh', desc: 'Roof of the world', img: 'https://images.unsplash.com/photo-1606117331085-5760e3b58520?auto=format&fit=crop&w=300&q=70' },
  { x: 72, y: 30, name: 'Nubra Valley', desc: 'Camels in the dunes', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=300&q=70' },
  { x: 88, y: 50, name: 'Pangong Lake', desc: 'Where heaven meets earth', img: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=300&q=70' },
];

// SVG path connecting the stops (% coords mapped to viewBox 0 0 100 100)
const PATH_D = `M 8,72 C 12,65 18,55 22,48 C 26,41 32,36 38,32 C 44,28 50,22 55,20 C 62,18 68,22 72,30 C 76,38 82,44 88,50`;

export default function JourneyPath() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const pinRef = useRef(null);

  // Framer parallax for background
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  useEffect(() => {
    let ctx;
    (async () => {
      const gsap = (await import('gsap')).default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const path = pathRef.current;
      if (!path) return;

      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      ctx = gsap.context(() => {
        // Draw the path as you scroll
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1.5,
          },
        });

        // Animate each stop marker in sequence
        stops.forEach((_, i) => {
          const marker = document.querySelector(`[data-stop="${i}"]`);
          if (!marker) return;
          gsap.fromTo(
            marker,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top ${60 - i * 7}%`,
                toggleActions: 'play none none reverse',
              },
            }
          );

          const card = document.querySelector(`[data-card="${i}"]`);
          if (!card) return;
          gsap.fromTo(
            card,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top ${58 - i * 7}%`,
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      });
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden
      >
        <div style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(197,164,109,0.05), transparent 70%)' }} className="absolute inset-0" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(197,164,109,1) 1px, transparent 1px), linear-gradient(90deg, rgba(197,164,109,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            The Route
          </motion.span>
          <motion.h2
            className="section-title mt-3"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            From the First Step to the{' '}
            <span className="gradient-text italic">Last Horizon</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-sm font-light max-w-lg mx-auto"
            style={{ color: '#A8A8A8' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Every great journey is a sequence of extraordinary moments. Watch your path unfold.
          </motion.p>
        </div>

        {/* Map SVG */}
        <div className="relative w-full" style={{ paddingBottom: '45%' }}>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            {/* Background terrain lines */}
            <path d="M 0,90 Q 25,70 50,85 Q 75,100 100,80" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.3" />
            <path d="M 0,60 Q 30,45 60,55 Q 80,62 100,50" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />

            {/* The animated journey path */}
            <path
              ref={pathRef}
              d={PATH_D}
              fill="none"
              stroke="#C5A46D"
              strokeWidth="0.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="3 2"
            />

            {/* Glow duplicate */}
            <path
              d={PATH_D}
              fill="none"
              stroke="rgba(197,164,109,0.15)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {/* Stop markers & cards */}
          {stops.map((stop, i) => (
            <div
              key={stop.name}
              className="absolute"
              style={{ left: `${stop.x}%`, top: `${stop.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              {/* Animated pulse ring */}
              <div
                data-stop={i}
                className="relative"
                style={{ transform: 'scale(0)', opacity: 0 }}
              >
                <div
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ background: 'rgba(197,164,109,0.3)', scale: 2 }}
                />
                <div
                  className="relative h-4 w-4 rounded-full border-2 cursor-pointer"
                  style={{ background: '#0A0A0A', borderColor: '#C5A46D', boxShadow: '0 0 12px rgba(197,164,109,0.6)' }}
                >
                  <div className="absolute inset-1 rounded-full" style={{ background: '#C5A46D' }} />
                </div>
              </div>

              {/* Info card */}
              <div
                data-card={i}
                className="absolute z-20 pointer-events-none"
                style={{
                  opacity: 0,
                  width: '140px',
                  top: i % 2 === 0 ? '24px' : 'auto',
                  bottom: i % 2 !== 0 ? '24px' : 'auto',
                  left: i > 3 ? 'auto' : '12px',
                  right: i > 3 ? '12px' : 'auto',
                }}
              >
                <div
                  className="overflow-hidden"
                  style={{ borderRadius: '12px', border: '1px solid rgba(197,164,109,0.2)', background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(12px)' }}
                >
                  <img src={stop.img} alt={stop.name} className="w-full object-cover" style={{ height: '72px' }} loading="lazy" />
                  <div className="px-3 py-2">
                    <p className="font-display text-sm font-medium" style={{ color: '#F5F5F5' }}>{stop.name}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#A8A8A8' }}>{stop.desc}</p>
                  </div>
                </div>
                {/* Connector dot */}
                <div className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ background: '#C5A46D' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Route legend */}
        <motion.div
          className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {stops.map((s, i) => (
            <div key={s.name} className="flex items-center gap-2">
              <span className="text-xs font-medium" style={{ color: '#C5A46D' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-xs" style={{ color: 'rgba(245,245,245,0.5)' }}>{s.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
