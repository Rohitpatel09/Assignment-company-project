import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        
        <div className="hero-left">

          <div className="hero-badge">
            Custom Automation. Real Results. Zero Chaos.
          </div>

          <ul className="hero-heading">
            <li>No Gimmicks,</li>
            <li>
              <span className="highlight underline">No Templates,</span>
            </li>
            <li>No Fake Commitments,</li>
            <li>
              Actual work, manual to <br />
              <span className="highlight underline">
                Massive — Automation
              </span>
            </li>
          </ul>

          <p className="hero-desc">
            Transform your business operations with intelligent automation and
            custom-built web applications that actually deliver results.
          </p>

          <p className="hero-desc">
            We help you streamline processes, reduce manual work, and scale
            efficiently with smart technology solutions.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start Free Trial →
            </button>

            <button className="secondary-btn">
              View Case Studies ↗
            </button>
          </div>

        </div>

       
        <div className="hero-right">

          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>

          <div className="stats">
            <div className="stat-card">
              <h3>750+</h3>
              <div className="line"></div>
              <p>Automated Workflows</p>
            </div>

            <div className="stat-card">
              <h3>400+</h3>
              <div className="line"></div>
              <p>Active Integrations</p>
            </div>

            <div className="stat-card">
              <h3>4+</h3>
              <div className="line"></div>
              <p>Hours Saved Daily</p>
            </div>

            <div className="stat-card">
              <h3>98+</h3>
              <div className="line"></div>
              <p>Client Satisfaction</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;