import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [activeSection, setActiveSection] = useState('home');

  // Mouse Glow Event Tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Viewport Scroll Tracker for Navigation Indicators
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      threshold: 0.25,
      rootMargin: '-10% 0px -45% 0px'
    });

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>
      {/* Custom Mouse Spotlight glow */}
      <div 
        className="mouse-glow" 
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      ></div>

      {/* Floating Animated CSS Orbs */}
      <div className="orb-container">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Page Header and Sticky Nav */}
      <Navbar activeSection={activeSection} />

      {/* Main Layout Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Resume />
        <Contact />
      </main>

      {/* Page Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p className="footer-copy">&copy; 2026 Elango V. Built with passion &amp; React.js.</p>
          <div className="footer-links">
            <a href="mailto:elango040806@gmail.com" aria-label="Email"><i className="fa-regular fa-envelope"></i></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="https://github.com/Elangosandhiya" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
          </div>
        </div>
      </footer>

      {/* Back to Top floating clicker */}
      <ScrollToTop />
    </>
  );
}

export default App;
