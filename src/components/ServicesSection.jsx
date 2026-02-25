import React, { useState } from "react";
import "./ServicesSection.css";

const services = [
  {
    title: "Google Sheet Automation",
    desc: "Unlock the full potential of your business operations with powerful, customized workflow automation built on Google Sheets.",
    image: "/sheets.png",
  },
  {
    title: "WhatsApp API Integration",
    desc: "Automate customer communication, reminders, and notifications using WhatsApp automation workflows.",
    image: "/whatsapp.png",
  },
  {
    title: "Email Integration",
    desc: "Automate emails, triggers, and reporting workflows to streamline communication.",
    image: "/email.png",
  },
  {
    title: "Web App Development",
    desc: "Build scalable web applications with modern technologies and automation systems.",
    image: "/webapp.png",
  },
];

const ServicesSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="services-section">
      <div className="services-container">

        
        <div className="services-header">
          <div>
            <span className="tag">Our Services</span>
            <h2>
              Boost your Business Growth with <br />
              excellent effective services
            </h2>
          </div>

          <div className="view-btn">
            <span>View All Work ↗</span>
          </div>
        </div>

        
        <div className="services-content">

         
          <div className="services-list">
            {services.map((service, index) => (
              <div
                key={index}
                className={`service-item ${
                  active === index ? "active" : ""
                }`}
                onMouseEnter={() => setActive(index)}
              >
                <div>
                  <h3>{service.title}</h3>
                  {active === index && <p>{service.desc}</p>}
                </div>

                <div className="arrow">↗</div>
              </div>
            ))}
          </div>

          
          <div className="services-image">
            <img src="./src/assets/sheet.webp" alt="service" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;