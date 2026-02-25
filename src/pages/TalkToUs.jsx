import React from 'react';
import './TalkToUs.css';

const TalkToUs = () => {
  return (
    <div className="page-wrapper">
     
      <section className="hero-section">
       <nav className="breadcrumb">
  <a href="/" className="breadcrumb-link">Home</a>  /  <span className="breadcrumb-active">Contact</span>
</nav>

        <div className="status-badge">
          <span className="dot"></span>
          Get in Touch
        </div>

        <h1 className="main-title">Contact Us</h1>
        <h2 className="gradient-title">Let's Start Your Project</h2>

        <p className="hero-description">
          Ready to transform your business with automation? Reach out to our team 
          for a free consultation and discover how we can help you achieve your goals.
        </p>

        <button className="hero-cta" onClick={() => document.getElementById('contact-form-anchor').scrollIntoView({ behavior: 'smooth' })}>
          Schedule a Call
        </button>

        <div className="scroll-indicator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

    
      <section id="contact-form-anchor" className="contact-form-section">
        <div className="contact-grid">
          
       
          <aside className="info-card">
            <div className="info-header">
              <span className="accent-bar"></span>
              <h3>Contact Information</h3>
            </div>
            
            <div className="info-content">
              {[
                { icon: "✉", label: "Email us", value: "ceo@smartitbox.in", sub: "We'll respond within 24 hours" },
                { icon: "📞", label: "Call us", value: "+91 8178740797", sub: "Mon-Fri from 9am to 5pm" },
                { icon: "📍", label: "Visit us", value: "Noida, Sector 63", sub: "Block A Skytex, Plot 64, Sector 63, Noida" },
                { icon: "🕒", label: "Office hours", value: "Monday - Friday", sub: "9:00 AM - 6:00 PM PST" }
              ].map((item, idx) => (
                <div className="info-item" key={idx}>
                  <div className="icon-circle">{item.icon}</div>
                  <div className="info-text">
                    <p className="label">{item.label}</p>
                    <p className="highlight">{item.value}</p>
                    <p className="subtext">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          
          <main className="form-container">
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Enter your full name" required />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="Enter your email" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company</label>
                  <input type="text" placeholder="Your company name" />
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <select required>
                    <option value="">Select a subject</option>
                    <option value="automation">Automation</option>
                    <option value="consultation">Consultation</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label>Message *</label>
                  <span className="char-count">0/10 min</span>
                </div>
                <textarea placeholder="Tell us about your project..." rows="5" required></textarea>
              </div>

              <div className="form-footer">
                <div className="required-notice">✓ * Required fields</div>
                <button type="submit" className="send-button">
                  Send Message <span>✈</span>
                </button>
              </div>
            </form>
          </main>
        </div>
      </section>
    </div>
  );
};

export default TalkToUs;