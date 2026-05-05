'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useRef } from 'react';

const trips = [
  {
    name: 'Ladakh High Passes',
    region: 'Himalayas, India',
    days: 9,
    img: 'https://images.unsplash.com/photo-1606117331085-5760e3b58520?auto=format&fit=crop&w=1400&q=70',
    color: 'from-amber-300 to-ember',
  },
  {
    name: 'Coastal Vietnam',
    region: 'Hai Van Pass',
    days: 7,
    img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=70',
    color: 'from-emerald-300 to-emerald-700',
  },
  {
    name: 'Iceland Ring Road',
    region: 'Reykjavik loop',
    days: 11,
    img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=70',
    color: 'from-sky to-indigo-500',
  },
  {
    name: 'Atlas Mountains',
    region: 'Morocco',
    days: 8,
    img: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1400&q=70',
    color: 'from-rose-300 to-rose-700',
  },
];

export default function Destinations() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section ref={ref} id="destinations" className="relative py-32 overflow-hidden">
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 opacity-40"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,122,24,0.25),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(124,197,255,0.25),transparent_60%)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <span className="eyebrow">handpicked routes</span>
            <h2 className="section-title mt-3">
              Where the <span className="gradient-text italic">road</span> takes you.
            </h2>
          </div>
          <p className="max-w-md text-sand/70">
            Each itinerary is scouted on the ground by our riders — small groups, hidden
            pit-stops, no tourist traps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {trips.map((t, i) => (
            <Card key={t.name} {...t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ name, region, days, img, color, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl h-[420px] glass"
    >
      <motion.img
        src={img}
        alt={name}
        loading="lazy"
        style={{ y: imgY }}
        className="absolute inset-0 -z-10 h-[120%] w-full object-cover scale-110 group-hover:scale-125 transition-transform duration-[1500ms]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-end p-8">
        <div className="flex items-center gap-2 text-sand/70 text-sm">
          <MapPin className="h-4 w-4" /> {region}
        </div>
        <h3 className="font-display text-4xl mt-2">{name}</h3>
        <div className="mt-4 flex items-center justify-between">
          <span className={`inline-block bg-gradient-to-r ${color} text-ink rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wider`}>
            {days} days
          </span>
          <a href="#booking" className="text-sand/80 hover:text-ember transition text-sm">
            Reserve →
          </a>
        </div>
      </div>
    </motion.article>
  );
}
