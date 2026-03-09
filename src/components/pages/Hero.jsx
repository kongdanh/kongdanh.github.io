import React from 'react'
import './Hero.css'

export default function Hero() {
  return (
    <section className="page hero">
      <div className="hero-content">
        <div className="hero-avatar">
          <img 
            src="https://avatars.githubusercontent.com/u/177699887" 
            alt="Danh Công"
            className="avatar-img"
          />
        </div>

        <div className="hero-intro">
          <h1 className="hero-name">Danh Công</h1>
          <p className="hero-subtitle">@KongDanh</p>
          
          <p className="hero-title">Backend Developer & Software Engineering Student</p>
          
          <p className="hero-bio">
            Building scalable backend systems with clean architecture & OOP principles
          </p>

          <p className="hero-tagline">
            "Focus on practical solutions, not just code."
          </p>

          <div className="hero-social">
            <a href="https://github.com/kongdanh" target="_blank" rel="noopener noreferrer" className="social-btn github">
              <span className="icon">🐙</span> GitHub
            </a>
            <a href="https://www.linkedin.com/in/danh-c%C3%B4ng-76a193394/" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
              <span className="icon">💼</span> LinkedIn
            </a>
            <a href="https://facebook.com/cong.danh.112005" target="_blank" rel="noopener noreferrer" className="social-btn facebook">
              <span className="icon">👥</span> Facebook
            </a>
            <a href="mailto:danhcong6205@gmail.com" className="social-btn email">
              <span className="icon">📧</span> Email
            </a>
          </div>

          <div className="scroll-hint">
            Scroll to explore →
          </div>
        </div>
      </div>
    </section>
  )
}
