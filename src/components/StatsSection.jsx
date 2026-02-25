import React from "react";
import "./StatsSection.css";

const StatsSection = () => {
  const stats = [
    { number: "3K+", title: "Successful Project" },
    { number: "20+", title: "Experienced Team" },
    { number: "150+", title: "Happy Customers" },
    { number: "50+", title: "Client 5 Star Review" },
  ];

  const stripItems = [
    "Google Sheets",
    "FMS Systems",
    "Full Kitting",
    "Production Planning",
    "PMS Solutions",
    "Machine-Wise Planning",
    "Workflow Automation",
  ];

  return (
    <>
      
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <h2>{item.number}</h2>
              <div className="divider"></div>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </section>

     
      <div className="scroll-strip">
        <div className="scroll-track">
          {stripItems.concat(stripItems).map((item, index) => (
            <span key={index} className="strip-item">
              {item} ⭐
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default StatsSection;