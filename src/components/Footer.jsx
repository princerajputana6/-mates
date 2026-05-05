import { Compass, Instagram, Youtube, Mail } from 'lucide-react';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Compass className="h-7 w-7 text-ember" />
            <Brand size="lg" gradient />
          </div>
          <p className="mt-4 text-sand/70 max-w-sm">
            A small crew of riders, guides and storytellers crafting trips that you will
            still talk about a decade later.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">explore</p>
          <ul className="space-y-2 text-sand/80">
            <li><a href="#destinations" className="hover:text-ember">Destinations</a></li>
            <li><a href="#services" className="hover:text-ember">Services</a></li>
            <li><a href="#booking" className="hover:text-ember">Booking</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">say hi</p>
          <ul className="space-y-2 text-sand/80">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@safarmates.travel</li>
            <li className="flex items-center gap-2"><Instagram className="h-4 w-4" /> @safarmates</li>
            <li className="flex items-center gap-2"><Youtube className="h-4 w-4" /> /safarmates</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sand/50 text-sm">
        © {new Date().getFullYear()} सफ़रmates Travel Co. — Crafted for the curious.
      </div>
    </footer>
  );
}
