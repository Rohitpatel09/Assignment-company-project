import React from "react";
import "./BusinessAutomation.css";

const BusinessAutomation = () => {
  return (
    <section className="automation-section">
      <div className="automation-container">

       
        <div className="left-content">

          <span className="badge">Welcome to SMART ITBOX</span>

          <h1>
            Comprehensive Business Process <br />
            <span className="highlight">Automation</span>
          </h1>

          <p className="description">
            Streamline, simplify, and scale your operations with tailored
            automation solutions.
          </p>

          <p className="description">
            At <b>SMART ITBOX</b>, we specialize in building end-to-end business
            systems using Google Sheets-based automation and custom Web Apps.
            Our solutions bring efficiency, accuracy, and transparency while
            reducing manual effort and eliminating errors.
          </p>

          
          <div className="features">
            <ul>
              <li>Automate workflows</li>
              <li>Enable real-time insights</li>
              <li>MD Dashboard (‘)</li>
              <li>Live Sales Survey</li>
            </ul>

            <ul>
              <li>Centralize data</li>
              <li>Reduce manual tasks</li>
              <li>Realtime Sales Summary</li>
            </ul>
          </div>

          <p className="footer-text">
            Whether you're managing inventory, sales, market survey, or client
            onboarding — we make your business smarter, faster, and future-ready.
          </p>

          <button className="about-btn">
            More About Us →
          </button>

        </div>

        
        <div className="right-content">

          <img
            src="./src/assets/women.webp"
            alt="automation"
            className="main-img"
          />

          <div className="side-column">
            <img
              src="./src/assets/team.webp"
              alt="team"
              className="small-img"
            />

            <div className="stats-card">
              <h2>100%</h2>
              <p>Client Satisfaction</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default BusinessAutomation;