import React, { useState, useEffect } from 'react';

const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'resume', label: 'Resume' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`} id="header">
      <div className="nav-container">
        <a href="#home" className="logo" onClick={closeMobileMenu}>
          Elango
        </a>
        
        <button 
          className={`mobile-nav-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
          aria-label="Toggle Menu" 
          id="mobile-toggle"
          onClick={toggleMobileMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`} id="nav-menu">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a 
                  href={`#${link.id}`} 
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="#contact" 
                className={`nav-link nav-cta ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Let's Talk
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
