import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import StorySection from '@/components/StorySection';
import Destinations from '@/components/Destinations';
import JourneyPath from '@/components/JourneyPath';
import HorizontalGallery from '@/components/HorizontalGallery';
import Services from '@/components/Services';
import Statistics from '@/components/Statistics';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="relative" style={{ background: '#0A0A0A' }}>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <StorySection />
          <Destinations />
          <JourneyPath />
          <HorizontalGallery />
          <Services />
          <Statistics />
          <Testimonials />
          <CTASection />
          <BookingForm />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
