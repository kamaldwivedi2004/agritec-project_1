import React from 'react';
import { useScrollReveal } from './hooks';

import TopBar           from './components/TopBar';
import Navbar           from './components/Navbar';
import Hero             from './components/Hero';
import QuickContact     from './components/QuickContact';
import About            from './components/About';
import Services         from './components/Services';
import Stats            from './components/Stats';
import VideoSection     from './components/VideoSection';
import FeedingSection   from './components/FeedingSection';
import HowItWorks       from './components/HowItWorks';
import Testimonials     from './components/Testimonials';
import Partners         from './components/Partners';
import RegenerativeFarming from './components/RegenerativeFarming';
import Impact           from './components/Impact';
import FAQ              from './components/FAQ';
import Contact          from './components/Contact';
import Blog             from './components/Blog';
import Footer           from './components/Footer';
import ScrollToTop      from './components/ScrollToTop';

export default function App() {
  useScrollReveal();   // attaches IntersectionObserver for all .reveal elements

  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <QuickContact />
      <About />
      <Services />
     {/* <Stats />*/}
      <VideoSection />
      <FeedingSection />
      <HowItWorks />
     {/*</>estimonials /> */}
      <Partners />
      <RegenerativeFarming />
      <Impact />
      <FAQ />
      <Contact />
      {/* <Blog /> */}
      <Footer />
      <ScrollToTop />
    </>
  );
}
