import React from 'react'
import './Portfolio.css'

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Bookstore Backend Service",
      date: "2025",
      type: "Java Programming Course",
      description: "A robust backend service for bookstore management built with Java. Implements OOP principles, JDBC database connections, and comprehensive CRUD operations for managing books, inventory, and orders.",
      technologies: ["Java", "MySQL", "JDBC", "OOP"],
      highlights: [
        "Object-Oriented Design patterns",
        "Database connectivity & optimization",
        "RESTful API principles",
        "Error handling & validation"
      ],
      github: "https://github.com/kongdanh/bookstore-backend-service"
    },
    {
      id: 2,
      title: "Smart School Bus Tracker",
      date: "2024",
      type: "Software Engineering Course",
      description: "A real-time tracking system for school bus safety and management. Focuses on location tracking, student status monitoring, and event processing with emphasis on logic implementation and data handling.",
      technologies: ["JavaScript", "Real-time Processing", "Event Handling"],
      highlights: [
        "Real-time data processing",
        "Geographic location tracking",
        "Student status management",
        "Event-driven architecture"
      ],
      github: "https://github.com/kongdanh/smart-school-bus-tracker"
    }
  ]

  return (
    <section className="page portfolio">
      <div className="portfolio-container">
        <h2 className="portfolio-title">Featured Projects</h2>
        
        <div className="projects-showcase">
          {projects.map((project, index) => (
            <div key={project.id} className={`project-card project-${index + 1}`}>
              <div className="project-header">
                <div className="project-meta">
                  <h3 className="project-name">{project.title}</h3>
                  <span className="project-date">{project.date}</span>
                </div>
                <span className="project-type">{project.type}</span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                <h4>Key Achievements:</h4>
                <ul>
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-chip">{tech}</span>
                ))}
              </div>

              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>

        <div className="projects-note">
          <p>Actively refactoring projects to implement Clean Architecture and modern backend practices.</p>
        </div>
      </div>
    </section>
  )
}
