import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const roles = [
    "Full Stack Developer.",
    "Front-End Developer.",
    "React Specialist.",
    "UI/UX Implementation Expert."
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    
    const handleType = () => {
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        setTypingSpeed(50);
      } else {
        setDisplayText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        setTypingSpeed(120);
      }

      if (!isDeleting && charIndex === currentRole.length) {
        setTypingSpeed(2000); // Wait at completed word
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex(prev => (prev + 1) % roles.length);
        setTypingSpeed(500); // Wait before starting next word
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, typingSpeed]);

  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <div className="hero-avatar-container scroll-reveal revealed">
          <img src="/profile.jpg" alt="Elango V Profile" className="hero-avatar" />
        </div>
        <div className="badge-container scroll-reveal revealed">
          <span className="hero-badge">
            <i className="fa-solid fa-circle-dot animate-pulse"></i> Open for Opportunities
          </span>
        </div>
        <h1 className="hero-title scroll-reveal revealed">
          Hi, I am <span className="gradient-text">Elango V</span>
        </h1>
        <h2 className="hero-subtitle scroll-reveal revealed">
          I'm a <span className="typing-container">{displayText}<span className="cursor">|</span></span>
        </h2>
        <p className="hero-desc scroll-reveal revealed">
          Full Stack Developer with hands-on experience building responsive, scalable web applications. Specializing in converting creative ideas or Figma designs into pixel-perfect, high-performance code.
        </p>
        <div className="hero-actions scroll-reveal revealed">
          <a href="#projects" className="btn btn-primary">Explore Projects <i className="fa-solid fa-arrow-right"></i></a>
          <a href="#resume" className="btn btn-secondary"><i className="fa-regular fa-file-lines" style={{ marginRight: '8px' }}></i> View Resume</a>
          <a href="#contact" className="btn btn-secondary">Get in Touch</a>
        </div>
        <div className="social-links-hero scroll-reveal revealed">
          <a href="mailto:elango040806@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email" title="Email Elango">
            <i className="fa-regular fa-envelope"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="https://github.com/Elangosandhiya" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://www.figma.com/files/team/1600921102145583799/project/547576703?fuid=1600921100315302430" target="_blank" rel="noopener noreferrer" aria-label="Figma" title="Figma Design">
            <i className="fa-brands fa-figma"></i>
          </a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <a href="#about" aria-label="Scroll Down">
          <span className="mouse">
            <span class="wheel"></span>
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
