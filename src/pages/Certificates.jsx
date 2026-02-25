import React from 'react';
import './Certificates.css';



const Certificates = () => {
  const certData = [
    {
      id: 1,
      image: "./src/assets/c1.png", 
      title: "INSTAA TOOL",
      subtitle: "Certificate of Appreciation"
    },
    {
      id: 2,
      image: "./src/assets/c2.jpg", 
      title: "AVANTI Overseas Pvt. Ltd.",
      subtitle: "Certificate of Appreciation"
    },
    {
      id: 3,
      image: "./src/assets/c3.png",
      title: "RMC Switchgears Ltd.",
      subtitle: "Certificate of Appreciation"
    }
  ];

  return (
    <section className="cert-section">
      <div className="cert-header">
        <div className="trust-badge">Trust & Recognition</div>
        <h2 className="cert-title">
          Certificates of <span className="yellow-text">Appreciation</span>
        </h2>
        <p className="cert-subtitle">
          Recognized by industry leaders for delivering reliable business automation and 
          Google Workspace solutions.
        </p>
      </div>

      <div className="cert-grid">
        {certData.map((cert) => (
          <div key={cert.id} className="cert-card">
            <div className="cert-image-wrapper">
              <img 
                src={cert.image} 
                alt={`${cert.title} Certificate`} 
                className="cert-img"
              />
            </div>
            <div className="cert-footer">
              <h3 className="cert-name">{cert.title}</h3>
              <p className="cert-type">{cert.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;