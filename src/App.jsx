import React from 'react';
import { useLenis } from './hooks/useLenis';
import SmoothScrollWrapper from './components/SmoothScrollWrapper';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import IntoSection from './sections/IntroSection';
import ServicesSection from './sections/ServicesSection';
import CTABanner from './components/CTABanner';
import WorksSection from './sections/WorksSection';
import DevelopmentSection from './sections/DevelopmentSection';
import PhilosophySection from './sections/PhilosophySection';
import FooterSection from './sections/FooterSection';

function App() {
  useLenis(); // Initializes Lenis global instance and RAF

  return (
    <>
      <CustomCursor />
      <Navigation />
      <SmoothScrollWrapper>
        <main style={{ backgroundColor: '#0a0a0a' }}>
          <HeroSection />
          <IntoSection />
          <ServicesSection />
          <CTABanner />
          <WorksSection />
          <DevelopmentSection />
          {/* Optional: Kept PhilosophySection if user wants Lusion-style horizontal scrolling. If not requested to be removed, leaving it inside. The prompt didn't say to remove it. */}
          <PhilosophySection /> 
          <FooterSection />
        </main>
      </SmoothScrollWrapper>
    </>
  );
}

export default App;
