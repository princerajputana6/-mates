'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { RevealText, FadeUp } from './Animate';

export default function CTASection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden text-center py-24 px-8"
          style={{ borderRadius: '44px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(197,164,109,0.2)' }}
        >
          {/* Parallax background inside card */}
          <motion.div
            style={{ scale: bgScale, y: bgY }}
            className="absolute inset-0 -z-10 pointer-events-none origin-center"
          >
            <div style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(197,164,109,0.08), transparent 70%)' }} className="absolute inset-0" />
          </motion.div>

          {/* Animated corner accents */}
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
            <motion.div
              key={pos}
              className={`absolute ${pos} w-6 h-6`}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
            >
              <div className="w-full h-[1px]" style={{ background: '#C5A46D', opacity: 0.4 }} />
              <div className="h-full w-[1px] absolute top-0" style={{ background: '#C5A46D', opacity: 0.4, left: i % 2 === 0 ? '0' : 'auto', right: i % 2 !== 0 ? '0' : 'auto' }} />
            </motion.div>
          ))}

          <FadeUp delay={0.1}>
            <span className="eyebrow mb-6 block">Begin Your Journey</span>
          </FadeUp>

          <RevealText
            text="READY FOR YOUR NEXT ADVENTURE?"
            className="font-display mx-auto"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 500, letterSpacing: '0.04em', lineHeight: 1.1, maxWidth: '800px', color: '#F5F5F5' }}
            delay={0.15}
          />

          <FadeUp delay={0.35}>
            <p className="mt-8 mb-10 font-light text-base mx-auto" style={{ color: '#A8A8A8', maxWidth: '460px', lineHeight: 1.9 }}>
              Let our travel architects craft a journey that exceeds every expectation.
              Extraordinary begins with a single step.
            </p>
          </FadeUp>

          <FadeUp delay={0.5}>
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(197,164,109,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full px-10 py-4 text-sm font-medium tracking-widest uppercase"
              style={{ background: 'linear-gradient(135deg, #C5A46D, #e8cfa0)', color: '#0A0A0A', letterSpacing: '0.12em' }}
            >
              Plan Your Journey
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </FadeUp>
        </motion.div>
      </div>
    </section>
  );
}
