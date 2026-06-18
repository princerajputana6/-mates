'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mountain, Hotel, Route, Users } from 'lucide-react';
import { useRef } from 'react';
import { RevealText, FadeUp, StaggerChildren, StaggerItem } from './Animate';

const experiences = [
  { icon: Mountain, title: 'Adventure', desc: 'Mountain expeditions — high passes, remote trails, and landscapes that redefine awe.' },
  { icon: Hotel, title: 'Luxury Stays', desc: 'Premium stays with unmatched comfort — heritage properties, cliffside retreats, starlit camps.' },
  { icon: Route, title: 'Road Trips', desc: 'Curated journeys across hidden gems — every curve of the road tells a new story.' },
  { icon: Users, title: 'Group Tours', desc: 'Meet fellow travelers and make memories — small groups, big experiences, lifetime bonds.' },
];

export default function Services() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const textX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} id="experiences" className="relative py-32 overflow-hidden">

      {/* Deep parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10 pointer-events-none" aria-hidden>
        <div style={{ background: 'radial-gradient(ellipse 90% 60% at 50% 50%, rgba(197,164,109,0.04), transparent)' }} className="absolute inset-0" />
      </motion.div>

      {/* Horizontal scrolling watermark */}
      <motion.div
        style={{ x: textX }}
        aria-hidden
        className="absolute bottom-8 left-0 pointer-events-none select-none whitespace-nowrap font-display overflow-hidden"
        style={{ fontSize: 'clamp(5rem, 12vw, 10rem)', color: 'rgba(255,255,255,0.025)', fontWeight: 700 }}
      >
        EXPERIENCES · ADVENTURES · JOURNEYS · EXPERIENCES ·
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <FadeUp>
            <span className="eyebrow">What We Offer</span>
          </FadeUp>
          <RevealText text="Curated Experiences" className="section-title mt-3" delay={0.1} />
          <FadeUp delay={0.25}>
            <p className="mt-5 text-sm font-light" style={{ color: '#A8A8A8', lineHeight: 1.9 }}>
              Four ways to experience the extraordinary — each designed around what moves you most.
            </p>
          </FadeUp>
        </div>

        <StaggerChildren stagger={0.12} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp) => (
            <StaggerItem key={exp.title}>
              <ExperienceCard exp={exp} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function ExperienceCard({ exp }) {
  return (
    <motion.div
      className="group relative p-8 cursor-pointer h-full"
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '28px',
      }}
      whileHover={{ y: -14, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(197,164,109,0.4)';
        e.currentTarget.style.boxShadow = '0 24px 60px rgba(197,164,109,0.1)';
        e.currentTarget.style.background = 'rgba(197,164,109,0.04)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
      }}
    >
      {/* Icon */}
      <motion.div
        className="mb-6 inline-flex items-center justify-center h-14 w-14 rounded-2xl"
        style={{ background: 'rgba(197,164,109,0.1)', border: '1px solid rgba(197,164,109,0.2)' }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <exp.icon className="h-6 w-6" style={{ color: '#C5A46D' }} />
      </motion.div>

      <h3 className="font-display text-2xl font-medium mb-3" style={{ color: '#F5F5F5' }}>{exp.title}</h3>
      <p className="text-sm font-light leading-relaxed" style={{ color: '#A8A8A8', lineHeight: 1.8 }}>{exp.desc}</p>

      {/* Gold animated bottom border */}
      <motion.div
        className="absolute bottom-0 left-8 right-8 h-[1px]"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.4 }}
        style={{ background: 'linear-gradient(90deg, transparent, #C5A46D, transparent)', transformOrigin: 'center' }}
      />
    </motion.div>
  );
}
