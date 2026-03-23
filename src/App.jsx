import React from 'react';
import Banner from './components/Banner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustMarquee from './components/TrustMarquee';
import PainPoints from './components/PainPoints';
import Rooms from './components/Rooms';
import Comparison from './components/Comparison';
import Testimonials from './components/Testimonials';
import TrustFeatures from './components/TrustFeatures';
import Location from './components/Location';
import ContinuousImprovement from './components/ContinuousImprovement';
import Faq from './components/Faq';
import BottomCTA from './components/BottomCTA';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import StickyMobileBar from './components/StickyMobileBar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen relative font-sans">
      <Banner />
      <Navbar />
      <main>
        <Hero />
        <TrustMarquee />
        <PainPoints />
        <Rooms />
        <Comparison />
        <Testimonials />
        <TrustFeatures />
        <Location />
        <Faq />
        <ContinuousImprovement />
        <BottomCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StickyMobileBar />
    </div>
  );
}

export default App;
