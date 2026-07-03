import React from 'react';

const Education = () => {
  const certifications = [
    {
      title: "Full Stack Development Certification",
      issuer: "Zeneck InfoTech (2024)",
      icon: "fa-solid fa-certificate"
    },
    {
      title: "National Seminar on Tech Trends",
      issuer: "Computer Science & IT Seminar (2024)",
      icon: "fa-solid fa-users-rectangle"
    },
    {
      title: "Hackathon Participant",
      issuer: "Internal Coding Competition (2023)",
      icon: "fa-solid fa-trophy"
    }
  ];

  const languages = [
    { name: "Tamil", type: "Native" },
    { name: "English", type: "Professional" },
    { name: "Kannada", type: "Conversational" }
  ];

  return (
    <section className="education-section" id="education">
      <div className="section-container">
        <div className="section-header scroll-reveal revealed">
          <span className="section-tagline">Academic & Certs</span>
          <h2 className="section-title">Education & Credentials</h2>
          <div className="title-underline"></div>
        </div>

        <div className="resume-grid">
          {/* Left side: Education */}
          <div className="resume-column scroll-reveal revealed">
            <h3 className="column-title">
              <i className="fa-solid fa-graduation-cap"></i> Education
            </h3>
            <div className="edu-timeline">
              {/* College */}
              <div className="glass-card timeline-card">
                <span className="card-date">2022 – 2025</span>
                <h4 className="card-title">Bachelor of Science B.Sc. Information Technology</h4>
                <p class="card-org">Bharathidasan College of Arts and Science</p>
                <p class="card-sub">Bharathiyar University</p>
                <div className="card-score">
                  <span><strong>CGPA:</strong> 8.42</span>
                  <span><strong>Percentage:</strong> 84.21%</span>
                </div>
              </div>
              
              {/* School */}
              <div className="glass-card timeline-card">
                <span className="card-date">2021 – 2022</span>
                <h4 className="card-title">Higher Secondary Education</h4>
                <p class="card-org">Government Boys Higher Secondary School, Bhavani</p>
              </div>
            </div>
          </div>

          {/* Right side: Certifications & Languages */}
          <div className="resume-column scroll-reveal revealed">
            <h3 className="column-title">
              <i className="fa-solid fa-award"></i> Certifications & Highlights
            </h3>
            <div className="cert-list">
              {certifications.map((cert, index) => (
                <div key={index} className="glass-card cert-item-card">
                  <div className="cert-icon-wrapper">
                    <i className={cert.icon}></i>
                  </div>
                  <div className="cert-info">
                    <h4>{cert.title}</h4>
                    <span className="cert-issuer">{cert.issuer}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages Spoken Card */}
            <div className="glass-card lang-card scroll-reveal revealed">
              <h3 className="lang-title">
                <i className="fa-solid fa-language"></i> Languages
              </h3>
              <div className="lang-badges">
                {languages.map((lang, index) => (
                  <span key={index} className="lang-badge">
                    {lang.name} <small>({lang.type})</small>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
