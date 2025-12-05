import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CaseStudyGrid from './components/CaseStudyGrid';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden">
      <Navbar />
      <main className="relative">
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-900/10 pointer-events-none -z-10"></div>
        
        <Hero />
        <Stats />
        
        <CaseStudyGrid />
        <Process />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}

export default App;