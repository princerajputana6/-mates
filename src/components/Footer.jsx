'use client';
import { Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Left — brand */}
          <div>
            <p className="font-display text-2xl font-medium mb-3" style={{ color: '#F5F5F5' }}>
              SafarMates
            </p>
            <p className="text-sm font-light" style={{ color: '#A8A8A8', lineHeight: 1.7 }}>
              Luxury Travel Experiences
            </p>
          </div>

          {/* Center — links */}
          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {['Destinations', 'Experiences', 'About', 'Gallery'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm font-light transition-colors duration-300"
                    style={{ color: 'rgba(245,245,245,0.6)' }}
                    onMouseEnter={(e) => (e.target.style.color = '#C5A46D')}
                    onMouseLeave={(e) => (e.target.style.color = 'rgba(245,245,245,0.6)')}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — social */}
          <div>
            <p className="eyebrow mb-5">Follow Us</p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'YouTube' },
                { Icon: Facebook, label: 'Facebook' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(245,245,245,0.6)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(197,164,109,0.5)';
                    e.currentTarget.style.color = '#C5A46D';
                    e.currentTarget.style.background = 'rgba(197,164,109,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = 'rgba(245,245,245,0.6)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(245,245,245,0.35)' }}>
            © 2026 SafarMates
          </p>
          <p className="text-xs" style={{ color: 'rgba(245,245,245,0.35)' }}>
            Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
