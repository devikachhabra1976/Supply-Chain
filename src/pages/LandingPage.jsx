import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsStrip from '../components/StatsStrip';
import RoleFeatures from '../components/RolesFeatures';
import HowItWorks from '../components/Howitworks';
import ModulesGrid from '../components/Modulesgrid';
import ScreensPreview from '../components/Screenspreview';
import Testimonials from '../components/Testimonials';
import CTAForm from '../components/CTAForm';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="w-full min-h-screen bg-white text-slate-900">
      <TopBar />
      <Navbar />

      {/* IMPORTANT: main wrapper + vertical gaps */}
      <main className="flex flex-col gap-16 md:gap-24">
        <Hero />
        <StatsStrip />
        <RoleFeatures />
        <HowItWorks />
        <ModulesGrid />
        <ScreensPreview />
        <Testimonials />
        <CTAForm />
        <Footer />
      </main>
    </div>
  );
};

export default LandingPage;
