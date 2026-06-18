'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { RevealText, FadeUp } from './Animate';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80', alt: 'Mountain peaks', loc: 'Himalayas' },
  { src: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80', alt: 'Coastal road', loc: 'Vietnam' },
  { src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', alt: 'Iceland', loc: 'Iceland' },
  { src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80', alt: 'Desert dunes', loc: 'Jaisalmer' },
  { src: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=900&q=80', alt: 'Kashmir valley', loc: 'Kashmir' },
  { src: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80', alt: 'Coastal sunset', loc: 'Goa' },
  { src: 'https://images.unsplash.com/photo-1606117331085-5760e3b58520?auto=format&fit=crop&w=900&q=80', alt: 'Himalayan pass', loc: 'Ladakh' },
  { src: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=900&q=80', alt: 'Atlas mountains', loc: 'Morocco' },
];

export default function HorizontalGallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  // Move the track left as you scroll through the pinned section
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', '-175vw']);

  return (
    <section ref={containerRef} id="gallery" style={{ height: '600vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

        {/* Header */}
        <div className="px-10 mb-10 flex-shrink-0">
          <FadeUp>
            <span className="eyebrow">Visual Journey</span>
          </FadeUp>
          <RevealText text="Explore Moments" className="section-title mt-2" delay={0.1} />
        </div>

        {/* Horizontal track */}
        <div className="overflow-visible flex-shrink-0">
          <motion.div
            style={{ x }}
            className="flex gap-5 px-10 will-change-transform"
          >
            {galleryImages.map((img, i) => (
              <GalleryCard key={i} img={img} index={i} progress={scrollYProgress} />
            ))}
          </motion.div>
        </div>

        {/* Progress bar */}
        <div className="px-10 mt-6 flex-shrink-0">
          <div className="h-px max-w-xs" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: '0%', height: '100%', background: '#C5A46D' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryCard({ img, index, progress }) {
  // Each card enters with slight scale + fade based on its position in scroll
  const start = index / (galleryImages.length + 2);
  const end = (index + 3) / (galleryImages.length + 2);
  const opacity = useTransform(progress, [start, Math.min(start + 0.1, end)], [0.5, 1]);
  const scale = useTransform(progress, [start, Math.min(start + 0.15, end)], [0.9, 1]);
  // Subtle vertical parallax on each card's inner image
  const imgY = useTransform(progress, [0, 1], [`${-6 - index * 1.5}%`, `${6 + index * 1.5}%`]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="relative flex-shrink-0 overflow-hidden group cursor-pointer"
      style={{ width: 'min(380px, 55vw)', height: 'min(500px, 60vh)', borderRadius: '20px', flexShrink: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Parallax image */}
      <motion.img
        src={img.src}
        alt={img.alt}
        style={{ y: imgY }}
        className="absolute inset-0 h-[115%] -top-[7.5%] w-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />

      {/* Location label */}
      <motion.div
        className="absolute bottom-5 left-5"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 + index * 0.05 }}
      >
        <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: '#C5A46D' }}>
          {img.loc}
        </span>
      </motion.div>

      {/* Number */}
      <div className="absolute top-5 right-5">
        <span className="text-[10px] font-mono" style={{ color: 'rgba(245,245,245,0.4)' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(197,164,109,0.3)' }}
      />
    </motion.div>
  );
}
