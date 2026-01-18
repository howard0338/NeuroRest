import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Science } from './components/Science';
import { Team } from './components/Team';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-transparent font-sans text-silver-900 selection:bg-silver-200 selection:text-silver-900 relative">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-0">
        <Hero />
        <Features />
        <Science />
        <Team />
      </main>
      <Footer />
    </div>
  );
};

export default App;