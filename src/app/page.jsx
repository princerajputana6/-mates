import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import BikeRide from '@/components/BikeRide';
import Destinations from '@/components/Destinations';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <BikeRide />
        <Destinations />
        <Services />
        <Testimonials />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
