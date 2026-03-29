// FILE: app/page.jsx
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ventures from '@/components/Ventures';
import FeaturedVenture from '@/components/FeaturedVenture';
import About from '@/components/About';
import Listings from '@/components/Listings';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Ventures />
      <FeaturedVenture />
      <About />
      <Listings />
      <Contact />
      <Footer />
    </main>
  );
}
