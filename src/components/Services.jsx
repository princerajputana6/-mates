'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bike, Bus, Tent, Camera, ShieldCheck, Plane } from 'lucide-react';
import { useRef } from 'react';

const items = [
  { icon: Bike, title: 'Bike Expeditions', desc: 'Royal Enfields, KTMs and BMW GS — from highway cruisers to off-road monsters.' },
  { icon: Bus, title: 'Scenic Bus Tours', desc: 'Restored vintage coaches, panoramic windows, slow-travel routes.' },
  { icon: Tent, title: 'Wild Camping', desc: 'Stay under the stars at curated campsites with full gear provided.' },
  { icon: Camera, title: 'Photo Trips', desc: 'Travel with award-winning photographers in golden-hour magic.' },
  { icon: ShieldCheck, title: 'Travel Cover', desc: '24/7 medical, mechanical and rescue support across every route.' },
  { icon: Plane, title: 'Flight Stitching', desc: 'We bundle your air travel + transfers so you ride hassle-free.' },
];

export default function Services() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const titleX = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section ref={ref} id="services" className="relative py-32">
      <motion.h2
        style={{ x: titleX }}
        className="font-display text-[20vw] md:text-[14vw] leading-none whitespace-nowrap text-white/[0.04] absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none"
      >
        <span className="font-deva mr-6">सफ़र</span>mates · <span className="font-deva mr-6">सफ़र</span>mates ·
      </motion.h2>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="eyebrow">how we travel</span>
          <h2 className="section-title mt-3">
            Built for <span className="gradient-text italic">restless</span> travelers.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8, rotate: -1 }}
              className="glass p-8 group"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-ember to-amber-300 flex items-center justify-center text-ink mb-6 group-hover:scale-110 transition">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="text-sand/70 mt-3 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
