import React from "react";
import "./TrustedSection.css";

const companies = [
  "NKG Infrastructure",
  "Crystal",
  "CSR & A",
  "DM Group",
  "Lyra Labs",
  "Kothari Hyundai",
  "Leo",
  "Mani Jewel",
  "New Era Machines",
  "NJ Packaging",
  "Posh Ride",
  "Imast",
  "Sharda Cards",
  "Shiv Shakti",
  "Sriram Filters",
  "Soni Group Hospitals",
];

const TrustedSection = () => {
  return (
    <section className="trusted-section">
      <div className="trusted-container">
        <h2 className="trusted-title">
          Trusted by <span>46+</span> Industry Leaders Worldwide
        </h2>
        <p className="trusted-subtitle">
          Our clients span across 42+ industries globally
        </p>

        <div className="marquee">
          <div className="marquee-content">
            {[...companies, ...companies].map((company, index) => (
              <div className="logo-card" key={index}>
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSection;