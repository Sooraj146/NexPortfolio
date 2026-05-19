import { Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import ScrollToTop from './components/layout/ScrollToTop';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import AuroraBackground from './components/animations/AuroraBackground';
import MouseGlow from './components/animations/MouseGlow';
import ParticleField from './components/animations/ParticleField';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-dark-bg selection:bg-neon-cyan/30">
      {/* Global Animations/Overlays */}
      <AuroraBackground />
      <ParticleField />
      <MouseGlow />
      <ScrollProgress />
      
      {/* Layout Components */}
      <Navbar />
      <ScrollToTop />

      {/* Main Content */}
      <main className="relative z-10">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-dark-bg">
            <div className="w-12 h-12 border-4 border-neon-cyan border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
