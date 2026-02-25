// function Footer() {
//   return (
//     <footer className="footer">
//       <p>© 2026 SmartITBox Clone. All Rights Reserved.</p>
//     </footer>
//   );
// }

// export default Footer;

import "./Footer.css";
import { FaPaperPlane } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
function Footer() {
  return (
    <footer className="footer">

     
      <div className="footer-top">

      
        <div className="footer-about">
         <img src="./src/assets/logo.png" alt="logo" className="footer-logo" />

          <p>
            We help businesses transform their operations with intelligent
            automation and custom software solutions. Empowering growth
            through technology innovation.
          </p>

       <div className="social-icons">
  <a href="#"><FaFacebookF /></a>
  <a href="#"><FaTwitter /></a>
  <a href="#"><FaInstagram /></a>
  <a href="#"><FaLinkedinIn /></a>
  <a href="#"><FaYoutube /></a>
</div>
        </div>

      
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Portfolio</li>
            <li>Contact</li>
          </ul>
        </div>

   
        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li>Google Sheets Automation</li>
            <li>WhatsApp Integration</li>
            <li>Web Development</li>
            <li>Custom Software</li>
            <li>Business Automation</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Get in Touch</h3>
          <ul className="contact-info">
            <li><strong>Address:</strong> Block A Skytex, Plot 64, A Block, Sector 63, Noida</li>
            <li><strong>Phone:</strong> +91 8178740797</li>
            <li><strong>Email:</strong> ceo@smartitbox.in</li>
          </ul>
        </div>

      </div>

      
      <div className="divider"></div>

      
      <div className="newsletter">

        <div>
          <h2>Stay Updated</h2>
          <p>
            Subscribe to our newsletter for the latest updates, tips, and
            insights on business automation.
          </p>
        </div>

        <div className="subscribe-box">
          <input type="email" placeholder="Enter your email address" />
          <button className="subscribe-btn">
  <FaPaperPlane className="btn-icon" />
  Subscribe
</button>
        </div>

      </div>

      
      <div className="footer-bottom">
        <p>© 2024 Smart ITBox. All rights reserved.</p>

        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Policy</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
