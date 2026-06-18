'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { RevealText, SlideLeft, SlideRight, FadeUp } from './Animate';

export default function StorySection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Multi-layer parallax
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.25, 1.0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imageRotate = useTransform(scrollYProgress, [0, 0.6], [3, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.25], [0.4, 1]);
  const bgOrbY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  const lineW = useTransform(scrollYProgress, [0.1, 0.5], ['0%', '100%']);

  return (
    <section ref={ref} id="story" className="relative py-32 overflow-hidden">

      {/* Parallax background orb */}
      <motion.div
        style={{ y: bgOrbY }}
        className="absolute -z-10 pointer-events-none"
        style={{ top: '10%', right: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(197,164,109,0.06), transparent 70%)' }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT — text slides in from left */}
          <SlideLeft duration={1.0}>
            <FadeUp delay={0}>
              <span className="eyebrow mb-6 block tracking-[0.4em]">Our Philosophy</span>
            </FadeUp>

            <RevealText
              text="Where Every Journey Becomes A Story"
              className="font-display leading-[1.05] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5rem)', fontWeight: 500, color: '#F5F5F5' }}
              tag="h2"
              delay={0.1}
            />

            {/* Animated divider line */}
            <div className="h-px mb-8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div style={{ width: lineW, height: '100%', background: 'linear-gradient(90deg, #C5A46D, transparent)' }} />
            </div>

            <FadeUp delay={0.3}>
              <p className="text-base font-light leading-relaxed max-w-md" style={{ color: '#A8A8A8', lineHeight: 1.9 }}>
                We believe travel should leave a mark on your soul — not just your passport.
                Every route we craft is walked before you walk it, every stay is stayed before you stay.
                This is our promise: no tourist traps, only real moments.
              </p>
            </FadeUp>

            {/* Stats row */}
            <FadeUp delay={0.45}>
              <div className="mt-10 flex items-center gap-8">
                {[['10K+', 'Travelers'], ['50+', 'Destinations'], ['4.9★', 'Rating']].map(([val, label], i) => (
                  <div key={label} className="flex items-center gap-8">
                    {i > 0 && <div className="w-px h-10" style={{ background: 'rgba(255,255,255,0.1)' }} />}
                    <div>
                      <motion.p
                        className="font-display text-4xl font-medium"
                        style={{ color: '#C5A46D' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
                      >
                        {val}
                      </motion.p>
                      <p className="text-[10px] tracking-[0.25em] uppercase mt-1" style={{ color: '#A8A8A8' }}>{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </SlideLeft>

          {/* RIGHT — image slides in from right with parallax */}
          <SlideRight duration={1.1} delay={0.15}>
            <div className="relative h-[620px] overflow-hidden" style={{ borderRadius: '28px' }}>
              {/* Main image — scale + vertical parallax + rotation */}
              <motion.img
                src="https://images.unsplash.com/photo-1606117331085-5760e3b58520?auto=format&fit=crop&w=1400&q=85"
                alt="Luxury travel landscape"
                style={{ scale: imageScale, y: imageY, rotate: imageRotate, opacity: imageOpacity }}
                className="absolute inset-0 h-[115%] -top-[7.5%] w-full object-cover origin-center will-change-transform"
              />
              {/* Gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 60%)' }}
              />
              {/* Floating label */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <div
                  className="inline-flex items-center gap-3 px-5 py-3"
                  style={{ background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(20px)', borderRadius: '999px', border: '1px solid rgba(197,164,109,0.2)' }}
                >
                  <div className="h-2 w-2 rounded-full animate-pulse" style={{ background: '#C5A46D' }} />
                  <span className="text-xs tracking-widest uppercase" style={{ color: '#C5A46D' }}>Ladakh · 5,359m</span>
                </div>
              </motion.div>
            </div>
          </SlideRight>
        </div>
      </div>
    </section>
  );
}
