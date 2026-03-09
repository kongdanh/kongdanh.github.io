import React, { useState } from 'react'
import './ContactPage.css'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Using Formspree - replace YOUR_FORM_ID with your actual form ID from formspree.io
      const response = await fetch('https://formspree.io/f/xdawawaz', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page contact">
      <div className="contact-container">
        <h2 className="contact-title">Let's Work Together</h2>
        <p className="contact-subtitle">
          Got an interesting project or opportunity? I'd love to hear from you.
        </p>

        <div className="contact-content">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Reach Out</h3>
            
            <a href="mailto:danhcong6205@gmail.com" className="contact-link email-link">
              <span className="contact-icon">📧</span>
              <div className="contact-text">
                <p className="contact-label">Email</p>
                <p className="contact-value">danhcong6205@gmail.com</p>
              </div>
            </a>

            <a href="https://github.com/kongdanh" target="_blank" rel="noopener noreferrer" className="contact-link github-link">
              <span className="contact-icon">🐙</span>
              <div className="contact-text">
                <p className="contact-label">GitHub</p>
                <p className="contact-value">github.com/kongdanh</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/danh-c%C3%B4ng-76a193394/" target="_blank" rel="noopener noreferrer" className="contact-link linkedin-link">
              <span className="contact-icon">💼</span>
              <div className="contact-text">
                <p className="contact-label">LinkedIn</p>
                <p className="contact-value">linkedin.com/in/danh-công</p>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h3>Send a Message</h3>
            
            {submitted && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent. I'll get back to you soon!
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-input form-textarea"
                  rows="5"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <p>&copy; 2026 Danh Công | Software Engineering Student</p>
        <p>Let's build something amazing together.</p>
      </footer>
    </section>
  )
}
