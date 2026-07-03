import React from 'react';

const Projects = () => {
  const projectsData = [
    {
      title: "Delvant CRM",
      description: "A live production Customer Relationship Management (CRM) platform. Engineered features for efficient invoice management, real-time item tracking, and workflow optimizations used daily in business operations.",
      status: "Live Production",
      statusIcon: "fa-solid fa-signal",
      tags: ["React.js", "Node.js", "MySQL", "Express"],
      highlights: [
        "Integrates RESTful APIs via Axios for seamless data exchange.",
        "Fully functional custom CRUD operations for invoices.",
        "High-performance load speed optimization across viewports."
      ],
      role: "Full Stack Architecture & UI Optimization",
      roleIcon: "fa-solid fa-user-gear",
      image: null,
      links: []
    },
    {
      title: "E-Bug Tracking System",
      description: "An AI-driven bug tracking and management application. Implemented automated issue classification, priority assessment using NLP, and developer recommendation engines to speed up resolving cycle times.",
      status: "Vercel Live",
      statusIcon: "fa-solid fa-rocket",
      tags: ["NLP / AI", "React.js", "Express.js", "MySQL"],
      highlights: [
        "Automated bug detection with fix suggestions.",
        "Real-time status dashboards & notifications.",
        "GitHub repository webhooks integration."
      ],
      role: "",
      image: "/project-bug.jpg",
      links: [
        { label: "Repository", url: "https://github.com/Elangosandhiya/Elango-E-bugTrackingSystem-collegeProject", icon: "fa-brands fa-github" },
        { label: "Demo", url: "#", icon: "fa-solid fa-arrow-up-right-from-square", disabled: true }
      ]
    },
    {
      title: "Rocketship AI Song Analyzer",
      description: "An AI-powered music analysis application that intelligently breaks down songs, providing insights into lyrics, mood, genre classification, and musical patterns using advanced machine learning algorithms.",
      status: "Open Source",
      statusIcon: "fa-solid fa-code-branch",
      tags: ["React.js", "Vite", "AI / ML", "JavaScript"],
      highlights: [
        "AI-driven song analysis with mood & genre detection.",
        "Interactive UI built with React and Vite for fast performance.",
        "Intelligent pattern recognition across musical elements."
      ],
      role: "",
      image: "/project-rocketship.jpg",
      links: [
        { label: "Repository", url: "https://github.com/Elangosandhiya/Rocketship-Ai-song-Analyzer", icon: "fa-brands fa-github" }
      ]
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="section-header scroll-reveal revealed">
          <span className="section-tagline">My Works</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="glass-card project-card scroll-reveal revealed">
              {project.image && (
                <div className="project-image-container">
                  <img src={project.image} alt={project.title} className="project-image" />
                </div>
              )}
              <div className="project-header">
                <div className="project-tags">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <span className="project-status-badge">
                  <i className={`${project.statusIcon} text-green`}></i> {project.status}
                </span>
              </div>
              
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight, hIndex) => (
                    <li key={hIndex}>
                      <i className="fa-solid fa-chevron-right"></i> {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="project-footer">
                {project.role && (
                  <span className="project-role">
                    <i className={project.roleIcon}></i> {project.role}
                  </span>
                )}
                
                {project.links && project.links.map((link, lIndex) => (
                  <a 
                    key={lIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`project-link ${link.disabled ? 'disabled' : ''}`}
                    aria-label={`${project.title} ${link.label}`}
                  >
                    <i className={link.icon}></i> {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
