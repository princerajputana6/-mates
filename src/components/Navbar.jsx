'use client';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#story', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#booking', label: 'Contact' },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(10,10,10,0.65)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          height: scrolled ? '65px' : '80px',
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <a href="#home" className="font-display text-xl font-medium tracking-wider text-cream hover:text-gold transition-colors duration-300">
            SafarMates
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-light tracking-wide text-cream/70 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#booking"
            className="hidden md:inline-flex items-center rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 text-gold hover:bg-gold hover:text-luxury hover:shadow-[0_0_30px_rgba(197,164,109,0.3)]"
            style={{ border: '1px solid rgba(197,164,109,0.5)' }}
          >
            Plan Journey
          </a>
        </nav>
      </motion.header>

      {/* Gold scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] overflow-hidden">
        <motion.div
          style={{ scaleX: progress, transformOrigin: '0% 50%', height: '100%', background: 'linear-gradient(90deg, #C5A46D, #e8cfa0)' }}
        />
      </div>
    </>
  );
}
