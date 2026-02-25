import React from "react";
import "./Cards.css";

const Cards = () => {
  return (
    <div className="cards-section">
      <div className="cards-container">

        <div className="card text-card">
          <h3>UI/UX Planning</h3>
          <div className="line"></div>
          <p>
            We design user-friendly interfaces and smooth user experiences
            that help businesses engage customers and improve usability
            across digital platforms.
          </p>
        </div>

        
        <div className="card text-card">
          <h3>Web Design</h3>
          <div className="line"></div>
          <p>
            Web design usually refers to the user experience aspects of
            website development rather than software development.
          </p>
        </div>

        <div className="card text-card">
          <h3>Digital Transformation</h3>
          <div className="line"></div>
          <p>
            Digital transformation is the incorporation of computer-based
            technologies into an organization’s products, processes and
            strategies.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Cards;