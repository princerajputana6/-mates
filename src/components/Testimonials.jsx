'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useRef } from 'react';

const reviews = [
  {
    name: 'Aarav Mehta',
    role: 'Photographer · Mumbai',
    text: 'The Ladakh trip rewired my idea of travel. Every stop felt like a film set, every rider became family.',
  },
  {
    name: 'Sienna Carter',
    role: 'Designer · Berlin',
    text: 'Iceland Ring Road was flawless. Itinerary, gear, mechanic on call — they thought of everything.',
  },
  {
    name: 'Daniel Park',
    role: 'Engineer · Seoul',
    text: 'I came for the bikes, stayed for the people. Already booked my second trip with सफ़रmates.',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const trackX = useTransform(scrollYProgress, [0, 1], ['10%', '-30%']);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <span className="eyebrow">postcards</span>
        <h2 className="section-title mt-3">
          Words from the <span className="gradient-text italic">road</span>.
        </h2>
      </div>

      <motion.div style={{ x: trackX }} className="flex gap-8 px-6 will-change-transform">
        {reviews.concat(reviews).map((r, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className="glass p-8 min-w-[340px] md:min-w-[460px]"
          >
            <Quote className="h-8 w-8 text-ember mb-4" />
            <p className="text-lg leading-relaxed text-sand/90">{r.text}</p>
            <div className="mt-6">
              <p className="font-display text-xl">{r.name}</p>
              <p className="text-sand/60 text-sm">{r.role}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
