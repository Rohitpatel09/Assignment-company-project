import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Certificates from "./pages/Certificates";
import TalkToUs from "./pages/TalkToUs";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RefundPolicy from "./pages/RefundPolicy";
import ServicesSection from "./components/ServicesSection";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/certificate" element={<Certificates />} />
        <Route path="/services" element={<ServicesSection />} />
        <Route path="/talk-to-us" element={<TalkToUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/company/about" element={<About />} />
        <Route path="/company/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/company/refund-policy" element={<RefundPolicy />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;