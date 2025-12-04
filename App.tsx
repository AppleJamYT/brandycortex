import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import FeaturesSystem from './components/FeaturesSystem';
import CompetitiveAdvantage from './components/CompetitiveAdvantage';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import StarBackground from './components/StarBackground';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-accent/30 selection:text-brand-accent relative">
      <StarBackground className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <ProblemSolution />
        <FeaturesSystem />
        <CompetitiveAdvantage />
        <Pricing />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;