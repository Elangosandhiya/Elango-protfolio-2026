import React from 'react';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="section-container">
        <div className="section-header scroll-reveal revealed">
          <span className="section-tagline">Background</span>
          <h2 className="section-title">About & Experience</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-grid">
          {/* Left side: Bio and Stats */}
          <div className="about-bio scroll-reveal revealed">
            <div className="glass-card bio-card">
              <h3>Professional Summary</h3>
              <p>
                As a passionate Full Stack Developer, I have gained valuable production-grade experience building live CRM modules and responsive client-facing interfaces. I enjoy bridging the gap between functional database backend architectures and highly interactive, user-friendly frontend designs.
              </p>
              <p>
                Equipped with strong foundational practices in Agile sprints, Git version control, and performance optimization across multiple screen resolutions.
              </p>
              <div className="quick-stats">
                <div className="stat-item">
                  <span className="stat-num">6+</span>
                  <span className="stat-label">Months Intern Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">10+</span>
                  <span class="stat-label">UI Components Built</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">15+</span>
                  <span class="stat-label">Figma to HTML Conversions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: Work Experience Timeline */}
          <div className="about-experience scroll-reveal revealed">
            <div className="glass-card experience-card">
              <div className="experience-header">
                <h3>Work Experience</h3>
                <span className="experience-badge">Current Role</span>
              </div>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="role-title">Full Stack Developer Intern</h4>
                    <span className="company-name">Kovaion Consulting, Coimbatore</span>
                    <span className="timeline-date">
                      <i className="fa-regular fa-calendar-days"></i> Jan 2025 – Present
                    </span>
                    <ul className="experience-bullets">
                      <li>Engineered and maintained live CRM modules for the <strong>Delvant</strong> project using React.js, Node.js, Express.js, and MySQL.</li>
                      <li>Built 10+ responsive, reusable UI components reducing overall UI development time.</li>
                      <li>Integrated RESTful APIs using Axios and implemented end-to-end CRUD operations for Invoice and Items modules.</li>
                      <li>Transformed 15+ Figma UI/UX wireframes into pixel-perfect, production-ready frontend layouts.</li>
                      <li>Optimized application load performance and cross-device responsiveness across 5+ screen size breakpoints.</li>
                      <li>Resolved 20+ production bugs through systematic debugging, and managed code reviews using Git/GitHub.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
