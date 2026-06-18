'use client';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { RevealText, FadeUp } from './Animate';

const testimonials = [
  { quote: 'SafarMates transformed our trip into an unforgettable experience. Every detail was perfection.', name: 'Aarav Mehta', role: 'Photographer · Mumbai', initials: 'AM' },
  { quote: 'The Ladakh journey rewired my idea of travel. Every stop felt cinematic, every rider became family.', name: 'Sienna Carter', role: 'Designer · Berlin', initials: 'SC' },
  { quote: 'Luxury and adventure in perfect balance. The Kashmir trip was the best decision I ever made.', name: 'Daniel Park', role: 'Entrepreneur · Seoul', initials: 'DP' },
  { quote: 'I came for the scenery and stayed for the soul. SafarMates creates experiences, not just tours.', name: 'Priya Sharma', role: 'Writer · Delhi', initials: 'PS' },
  { quote: 'From the first call to the final sunset, every moment was curated with extraordinary care.', name: 'Marco Rossi', role: 'Architect · Milan', initials: 'MR' },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const timerRef = useRef(null);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDir(1);
      setActive((p) => (p + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, []);

  function go(i) {
    setDir(i > active ? 1 : -1);
    setActive(i);
    startTimer();
  }

  const variants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0, scale: 0.96 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0, scale: 0.96 }),
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden
      >
        <div style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(197,164,109,0.05), transparent 70%)' }} className="absolute inset-0" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeUp>
            <span className="eyebrow">Postcards</span>
          </FadeUp>
          <RevealText text="Words from the Road" className="section-title mt-3" delay={0.1} />
        </div>

        {/* Main slider */}
        <div className="relative max-w-3xl mx-auto">
          <div className="relative overflow-hidden" style={{ minHeight: '280px' }}>
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={active}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col justify-center"
              >
                <div
                  className="p-10"
                  style={{
                    background: 'rgba(255,255,255,0.035)',
                    backdropFilter: 'blur(30px)',
                    WebkitBackdropFilter: 'blur(30px)',
                    border: '1px solid rgba(197,164,109,0.2)',
                    borderRadius: '32px',
                    boxShadow: '0 30px 80px rgba(197,164,109,0.08)',
                  }}
                >
                  <div className="text-5xl font-display mb-5" style={{ color: '#C5A46D', lineHeight: 1 }}>"</div>
                  <p className="text-lg font-light leading-relaxed mb-8" style={{ color: 'rgba(245,245,245,0.88)', lineHeight: 1.85 }}>
                    {testimonials[active].quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div
                      className="h-11 w-11 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0"
                      style={{ background: 'rgba(197,164,109,0.15)', color: '#C5A46D', border: '1px solid rgba(197,164,109,0.3)' }}
                    >
                      {testimonials[active].initials}
                    </div>
                    <div>
                      <p className="font-display text-lg" style={{ color: '#F5F5F5' }}>{testimonials[active].name}</p>
                      <p className="text-xs tracking-wider mt-0.5" style={{ color: '#A8A8A8' }}>{testimonials[active].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => go(i)}
                animate={{ width: i === active ? 32 : 8, background: i === active ? '#C5A46D' : 'rgba(255,255,255,0.2)' }}
                transition={{ duration: 0.35 }}
                className="rounded-full"
                style={{ height: '8px' }}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          {[[-1, '←'], [1, '→']].map(([d, arrow]) => (
            <motion.button
              key={d}
              onClick={() => go((active + d + testimonials.length) % testimonials.length)}
              whileHover={{ scale: 1.1, borderColor: 'rgba(197,164,109,0.6)' }}
              whileTap={{ scale: 0.95 }}
              className={`absolute top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center h-11 w-11 rounded-full transition-colors duration-300 ${d === -1 ? '-left-16' : '-right-16'}`}
              style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(245,245,245,0.6)' }}
            >
              {arrow}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
