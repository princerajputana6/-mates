'use client';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Compass } from 'lucide-react';
import { useEffect, useState } from 'react';
import Brand from './Brand';

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solid ? 'bg-ink/70 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-ember" />
            <Brand size="md" />
          </a>
          <ul className="hidden md:flex items-center gap-8 text-sm text-sand/80">
            <li><a href="#ride" className="hover:text-ember transition">The Ride</a></li>
            <li><a href="#destinations" className="hover:text-ember transition">Destinations</a></li>
            <li><a href="#services" className="hover:text-ember transition">Services</a></li>
            <li><a href="#booking" className="hover:text-ember transition">Book</a></li>
          </ul>
          <a href="#booking" className="btn-primary !py-2 !px-5 text-sm">Plan trip</a>
        </nav>
      </motion.header>

      <motion.div
        style={{ scaleX: progress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-ember via-amber-300 to-sky z-[60]"
      />
    </>
  );
}
