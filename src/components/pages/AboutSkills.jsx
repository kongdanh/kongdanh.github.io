import React from 'react'
import './AboutSkills.css'

export default function AboutSkills() {
  const skillsData = {
    backend: ['Java', 'Python', 'MySQL', 'JDBC', 'Spring Framework'],
    frontend: ['JavaScript', 'HTML/CSS', 'React'],
    tools: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman', 'Docker'],
    learning: ['Redis', 'Microservices', 'Clean Architecture']
  }

  return (
    <section className="page about-skills">
      <div className="as-container">
        <div className="as-grid">
          {/* About Section */}
          <div className="as-section about-box">
            <h2 className="as-title">About</h2>
            <p className="as-text">
              I'm a Software Engineering student at Saigon University with a passion for building scalable backend systems using Java and Python. I focus on applying OOP principles and clean architecture to create robust, maintainable applications.
            </p>
            <p className="as-text">
              My academic projects have taught me the importance of proper database design, API development, and real-time data processing. I'm committed to continuously upgrading my backend development skills.
            </p>
            <div className="highlight-box">
              <h4>🎯 Focus Areas:</h4>
              <ul>
                <li>Backend system architecture & design patterns</li>
                <li>Database design & optimization</li>
                <li>RESTful API development</li>
                <li>Clean code & OOP principles</li>
              </ul>
            </div>
          </div>

          {/* Skills Section */}
          <div className="as-section skills-box">
            <h2 className="as-title">Skills</h2>
            
            {/* Backend Skills */}
            <div className="skill-group">
              <h4 className="skill-category">🔧 Backend</h4>
              <div className="skills-list">
                {skillsData.backend.map((skill, idx) => (
                  <div key={idx} className="skill-tag backend-tag">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend Skills */}
            <div className="skill-group">
              <h4 className="skill-category">🎨 Frontend</h4>
              <div className="skills-list">
                {skillsData.frontend.map((skill, idx) => (
                  <div key={idx} className="skill-tag frontend-tag">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="skill-group">
              <h4 className="skill-category">🛠️ Tools & Platforms</h4>
              <div className="skills-list">
                {skillsData.tools.map((tool, idx) => (
                  <div key={idx} className="skill-tag tool-tag">
                    {tool}
                  </div>
                ))}
              </div>
            </div>

            {/* Learning */}
            <div className="skill-group">
              <h4 className="skill-category">📚 Currently Learning</h4>
              <div className="skills-list">
                {skillsData.learning.map((tech, idx) => (
                  <div key={idx} className="skill-tag learning-tag">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
