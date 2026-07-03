import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [isAnimate, setIsAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsAnimate(true);
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.15
    });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  const frontendSkills = [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript (ES6+)', level: 88 },
    { name: 'HTML5 & CSS3', level: 95 },
    { name: 'Bootstrap', level: 85 },
    { name: 'Context API', level: 80 }
  ];

  const backendSkills = [
    { name: 'Node.js', level: 85 },
    { name: 'Express.js', level: 85 },
    { name: 'MySQL', level: 80 },
    { name: 'RESTful APIs', level: 90 },
    { name: 'CRUD Workflows', level: 92 }
  ];

  const toolSkills = [
    { name: 'Git & GitHub', level: 90 },
    { name: 'Figma to Code', level: 95 },
    { name: 'Postman API Testing', level: 88 },
    { name: 'Vercel Deployment', level: 85 },
    { name: 'Axios Integration', level: 90 }
  ];

  const renderSkillList = (skills) => {
    return (
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index}>
            <span className="skill-name">{skill.name}</span>
            <div className="skill-progress">
              <div 
                className="skill-bar" 
                style={{ width: isAnimate ? `${skill.level}%` : '0%' }}
              ></div>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header scroll-reveal revealed">
          <span className="section-tagline">Capabilities</span>
          <h2 className="section-title">Technical Expertise</h2>
          <div className="title-underline"></div>
        </div>

        <div className="skills-grid">
          {/* Skill Category: Frontend */}
          <div className="glass-card skill-card scroll-reveal revealed">
            <div className="skill-icon-wrapper">
              <i className="fa-solid fa-laptop-code"></i>
            </div>
            <h3>Frontend Development</h3>
            {renderSkillList(frontendSkills)}
          </div>

          {/* Skill Category: Backend & Database */}
          <div className="glass-card skill-card scroll-reveal revealed">
            <div className="skill-icon-wrapper">
              <i className="fa-solid fa-server"></i>
            </div>
            <h3>Backend & Database</h3>
            {renderSkillList(backendSkills)}
          </div>

          {/* Skill Category: Tools & Workflows */}
          <div className="glass-card skill-card scroll-reveal revealed">
            <div className="skill-icon-wrapper">
              <i className="fa-solid fa-screwdriver-wrench"></i>
            </div>
            <h3>Tools & Deployment</h3>
            {renderSkillList(toolSkills)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
