import React from 'react';
import './ContactForm.css';

const ContactForm = () => {
  return (
    <section className="contact-section">
      <div className="contact-grid">
        
       
        <aside className="info-card">
          <div className="info-header">
            <span className="accent-bar"></span>
            <h3>Contact Information</h3>
          </div>
          
          <div className="info-content">
            <div className="info-item">
              <div className="icon-circle">✉</div>
              <div className="info-text">
                <p className="label">Email us</p>
                <p className="highlight">ceo@smartitbox.in</p>
                <p className="subtext">We'll respond within 24 hours</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-circle">📞</div>
              <div className="info-text">
                <p className="label">Call us</p>
                <p className="highlight">+91 8178740797</p>
                <p className="subtext">Mon-Fri from 9am to 5pm</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-circle">📍</div>
              <div className="info-text">
                <p className="label">Visit us</p>
                <p className="highlight">Noida, Sector 63</p>
                <p className="subtext">Block A Skytex, Plot 64, A Block, Sector 63, Noida</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon-circle">🕒</div>
              <div className="info-text">
                <p className="label">Office hours</p>
                <p className="highlight">Monday - Friday</p>
                <p className="subtext">9:00 AM - 6:00 PM PST</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Side: Form */}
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
                  <option value="consultation">Free Consultation</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label>Message *</label>
                <span className="char-count">0/10 min</span>
              </div>
              <textarea placeholder="Tell us about your project or inquiry..." rows="6" required></textarea>
            </div>

            <div className="form-footer">
              <div className="required-notice">
                <span className="check-icon">✓</span> * Required fields
              </div>
              <button type="submit" className="send-button">
                Send Message <span className="plane-icon">✈</span>
              </button>
            </div>
          </form>
        </main>

      </div>
    </section>
  );
};

export default ContactForm;