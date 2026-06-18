'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { RevealText, FadeUp, StaggerChildren, StaggerItem } from './Animate';

const destinations = [
  { name: 'Ladakh', desc: 'High altitude passes & monastery trails', img: 'https://images.unsplash.com/photo-1606117331085-5760e3b58520?auto=format&fit=crop&w=900&q=80' },
  { name: 'Spiti Valley', desc: 'Cold desert landscapes beyond the Himalayas', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80' },
  { name: 'Leh', desc: 'Ancient capital of the Himalayan kingdom', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80' },
  { name: 'Jaisalmer', desc: 'Golden city where the desert meets the stars', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80' },
  { name: 'Goa', desc: 'Coastal paradise with golden sands & spice', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80' },
  { name: 'Kashmir', desc: 'Heaven on earth — valleys, lakes & saffron', img: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=900&q=80' },
];

export default function Destinations() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const titleX = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={ref} id="destinations" className="relative py-32 overflow-hidden">

      {/* Floating section watermark — parallax */}
      <motion.div
        style={{ x: titleX }}
        aria-hidden
        className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap font-display"
        style={{ fontSize: 'clamp(6rem, 16vw, 14rem)', color: 'rgba(197,164,109,0.025)', fontWeight: 700, lineHeight: 1 }}
      >
        DESTINATIONS
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <div>
            <FadeUp>
              <span className="eyebrow">Handpicked Routes</span>
            </FadeUp>
            <RevealText
              text="Premium Destinations"
              className="section-title mt-3"
              delay={0.1}
            />
          </div>
          <FadeUp delay={0.3}>
            <p className="max-w-sm text-sm font-light leading-relaxed" style={{ color: '#A8A8A8', lineHeight: 1.9 }}>
              Each destination is scouted on foot by our team — small groups, hidden gems, no tourist traps.
            </p>
          </FadeUp>
        </div>

        {/* Grid — staggered */}
        <StaggerChildren stagger={0.1} className="grid md:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <StaggerItem key={dest.name}>
              <DestCard {...dest} index={i} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function DestCard({ name, desc, img, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <motion.article
      ref={ref}
      className="group relative overflow-hidden cursor-pointer"
      style={{ height: '580px', borderRadius: '24px' }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Parallax image */}
      <motion.img
        src={img}
        alt={name}
        loading="lazy"
        style={{ y: imgY }}
        className="absolute inset-0 h-[124%] -top-[12%] w-full object-cover will-change-transform transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
      />

      {/* Gradient overlay — extends on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)' }}
      />

      {/* Top tag */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
        className="absolute top-5 left-5"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase px-3 py-1 rounded-full"
          style={{ background: 'rgba(197,164,109,0.15)', color: '#C5A46D', border: '1px solid rgba(197,164,109,0.3)', backdropFilter: 'blur(10px)' }}
        >
          Explore
        </span>
      </motion.div>

      {/* Bottom content — slides up on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-7 z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
        <h3
          className="font-display text-3xl font-medium mb-2 transition-colors duration-300 group-hover:text-gold"
          style={{ color: '#F5F5F5' }}
        >
          {name}
        </h3>
        <p className="text-sm font-light mb-4 transition-opacity duration-300" style={{ color: 'rgba(245,245,245,0.65)' }}>
          {desc}
        </p>
        <motion.a
          href="#booking"
          className="inline-flex items-center gap-2 text-sm font-medium group/link"
          style={{ color: '#C5A46D' }}
          whileHover={{ gap: '12px' }}
        >
          <span>Book this trip</span>
          <motion.span
            className="transition-transform duration-300 group-hover/link:translate-x-1"
          >→</motion.span>
        </motion.a>
      </div>

      {/* Gold border glow on hover */}
      <div
        className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(197,164,109,0.35)' }}
      />
    </motion.article>
  );
}
