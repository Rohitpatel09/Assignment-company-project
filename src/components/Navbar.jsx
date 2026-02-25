import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-wrapper">

       
        <Link to="/" className="logo-box">
          <img src="./src/assets/logo.png" alt="logo" />
          <div className="logo-text">
            <h2>SMART <span>ITBOX</span></h2>
            <p>MAKE IT SMART</p>
          </div>
        </Link>

       
        <nav className="nav-center">
          <Link to="/certificate" className="nav-pill">Certificate</Link>
          <button className="nav-pill"><a href="/"></a>Products ▾</button>
          <button className="nav-pill"><a href="/services">Services ▾</a></button>
          <button className="nav-pill">Company ▾</button>
        </nav>

       
        <div className="nav-right">
          <span className="search-icon">🔍</span>
          <Link to="/talk-to-us" className="talk-btn">
            Talk to us →
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;