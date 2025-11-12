import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyIronSoft from './components/WhyIronSoft';
import CaseStudies from './components/CaseStudies';
import Servicess from './components/Servicess';
import Footer from './components/Footer';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className="bg-[#0A0E16] text-white font-sans">
      <Header />
      <Hero />
      <Services />
      <WhyIronSoft />
      <CaseStudies />
      <Servicess />
      <Blog />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
