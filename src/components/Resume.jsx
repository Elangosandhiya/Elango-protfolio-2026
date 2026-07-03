import React from 'react';

const Resume = () => {
  return (
    <section className="resume-section" id="resume" style={{ padding: '80px 24px', position: 'relative', zIndex: 2 }}>
      <div className="section-container">


        <div className="glass-card" style={{ padding: '40px', maxWidth: '900px', margin: '0 auto', textAlign: 'left', lineHeight: '1.6' }}>
          
          {/* Header */}
          <div style={{ position: 'relative', textAlign: 'center', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
            <button 
              onClick={() => window.print()} 
              className="btn btn-secondary no-print" 
              style={{ position: 'absolute', top: '0', right: '0', padding: '8px 16px', fontSize: '0.9rem' }}
              title="Download PDF"
            >
              <i className="fa-solid fa-download"></i> <span style={{ marginLeft: '6px' }}>PDF</span>
            </button>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '8px', color: 'var(--text-primary)' }}>Elango V</h1>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-secondary)', marginBottom: '16px', fontWeight: '500' }}>Full Stack Developer | Front-End Developer</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Coimbatore, Tamil Nadu <br />
              +91 7811806302 | elango040806@gmail.com <br />
              <span style={{ color: 'var(--color-primary)' }}>LinkedIn</span> | <a href="https://github.com/Elangosandhiya" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>GitHub</a> | <span style={{ color: 'var(--color-primary)' }}>Figma</span>
            </p>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Professional Summary</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Full Stack Developer with 6+ months of hands-on production experience at Kovaion Consulting (Jan 2025 – Present), specializing in React.js, JavaScript (ES6+), Node.js, Express.js, and MySQL. Proven ability to build responsive, scalable web applications, integrate RESTful APIs with Axios, implement CRUD operations, and convert Figma designs into production-ready UI. Experienced in Agile methodologies, Git version control, and full Software Development Life Cycle (SDLC). Adept at debugging, performance optimization, and cross-functional collaboration in live production environments.
            </p>
          </div>

          {/* Experience */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Experience</h3>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Full Stack Developer Intern</h4>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Jan 2025 – Present</span>
              </div>
              <p style={{ color: 'var(--color-secondary)', fontWeight: '600', marginBottom: '12px' }}>Kovaion Consulting, Coimbatore</p>
              
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '8px' }}>Engineered and maintained live CRM modules for the Delvant project using React.js, Node.js, Express.js, and MySQL.</li>
                <li style={{ marginBottom: '8px' }}>Built 10+ responsive, reusable UI components with React.js, HTML5, CSS3, and Bootstrap, reducing UI development time.</li>
                <li style={{ marginBottom: '8px' }}>Integrated RESTful APIs using Axios and implemented end-to-end CRUD operations for Items and Invoice management modules.</li>
                <li style={{ marginBottom: '8px' }}>Transformed 15+ Figma UI/UX wireframes into pixel-perfect, production-ready frontend applications.</li>
                <li style={{ marginBottom: '8px' }}>Optimized application load performance and cross-device responsiveness across 5+ screen size breakpoints.</li>
                <li style={{ marginBottom: '8px' }}>Collaborated in Agile sprints with developers and stakeholders, consistently delivering features on schedule.</li>
                <li style={{ marginBottom: '8px' }}>Resolved 20+ production bugs through systematic debugging and root cause analysis.</li>
                <li>Managed source code using Git and GitHub, including branching, pull requests, and code reviews.</li>
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Technical Skills</h3>
            <ul style={{ color: 'var(--text-secondary)' }}>
              <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--text-primary)' }}>Frontend:</strong> React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Responsive Web Design, Context API</li>
              <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--text-primary)' }}>Backend:</strong> Node.js, Express.js</li>
              <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--text-primary)' }}>Database:</strong> MySQL</li>
              <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--text-primary)' }}>Tools & Deployment:</strong> Git, GitHub, Figma, VS Code, Postman, Axios, Vercel</li>
              <li><strong style={{ color: 'var(--text-primary)' }}>Concepts:</strong> RESTful APIs, CRUD Operations, SDLC, Agile Methodology, UI/UX Design, Debugging, Performance Optimization, MVC Architecture</li>
            </ul>
          </div>

          {/* Projects */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Projects</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Rocketship — AI Music Genre Detection</h4>
                <span style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>ML Team Project, 2026 | GitHub</span>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '6px' }}>Developed a full-stack AI-powered music genre detection web application for an internal ML team using React.js and Vite.</li>
                <li style={{ marginBottom: '6px' }}>Integrated REST API with Python ML backend (/predict endpoint) using FormData for audio file uploads and URL-based predictions.</li>
                <li style={{ marginBottom: '6px' }}>Built interactive UI with real-time confidence score breakdown, genre bar charts, and prediction history table with CSV export.</li>
                <li style={{ marginBottom: '6px' }}>Implemented drag-and-drop file upload, Spotify link support, and fallback mock data for offline UI testing.</li>
                <li>Delivered production-ready React components (ScoreInput, ScoreBarChart, SongHistoryTable) with custom CSS glass-panel design.</li>
              </ul>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Delvant CRM</h4>
                <span style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>Live Production Application</span>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '6px' }}>Architected and maintained CRM modules using React.js, JavaScript, Bootstrap, Node.js, Express.js, and MySQL.</li>
                <li style={{ marginBottom: '6px' }}>Delivered Items and Invoice Management pages used daily in live production, improving business workflow efficiency.</li>
                <li style={{ marginBottom: '6px' }}>Integrated RESTful APIs via Axios for seamless real-time data exchange across 3+ business modules.</li>
                <li style={{ marginBottom: '6px' }}>Implemented full CRUD operations for invoice and item workflows, reducing manual data entry for end users.</li>
                <li>Optimized UI responsiveness across multiple screen sizes; actively involved in production deployment and maintenance.</li>
              </ul>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>E-Bug Tracking System</h4>
                <span style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>AI Generator (2025) | GitHub</span>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '6px' }}>Developed an AI-powered bug tracking system with automated bug detection and intelligent fix recommendations.</li>
                <li style={{ marginBottom: '6px' }}>Integrated Natural Language Processing (NLP) for automated bug report classification and priority assignment.</li>
                <li style={{ marginBottom: '6px' }}>Designed real-time dashboards, notification systems, and GitHub integration for centralized issue monitoring.</li>
                <li>Built with React.js, Node.js, Express.js, and MySQL; deployed on Vercel for live accessibility.</li>
              </ul>
            </div>
          </div>

          {/* Education & Certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Education</h3>
              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Bachelor of Science (B.Sc.) IT</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Bharathidasan College of Arts and Science</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Completed 2025 • 84.21% | CGPA: 8.42</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Higher Secondary Education</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Government Boys Higher Secondary School</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>2021 – 2022</p>
              </div>
            </div>

            <div>
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Certifications</h3>
                <ul style={{ listStyleType: 'circle', paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  <li style={{ marginBottom: '6px' }}>Full Stack Development Certification – Zeneck InfoTech (2024)</li>
                  <li style={{ marginBottom: '6px' }}>National Seminar on Recent Trends in IT (2024)</li>
                  <li>Hackathon Participant – Internal Coding Competition (2023)</li>
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', borderBottom: '2px solid rgba(99, 102, 241, 0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Languages</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Tamil | English | Kannada</p>
              </div>
            </div>
          </div>
          


        </div>
      </div>
    </section>
  );
};

export default Resume;
