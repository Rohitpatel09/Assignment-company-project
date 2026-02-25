import React from "react";
import "./Testimonials.css";
import { Star, Trophy, Globe, MessageSquare } from "lucide-react";
import { FaQuoteLeft } from "react-icons/fa";

const stats = [
  {
    icon: <Star size={24} />,
    value: "4.9/5",
    label: "Average Rating",
  },
  {
    icon: <Trophy size={24} />,
    value: "98%",
    label: "Client Retention",
  },
  {
    icon: <Globe size={24} />,
    value: "45+",
    label: "Global Clients",
  },
  {
    icon: <MessageSquare size={24} />,
    value: "15+",
    label: "Industries Served",
  },
];

const testimonials = [
  {
    text: "The team delivered exceptional results beyond our expectations. Their attention to detail and communication throughout the project was outstanding.",
    name: "Rajesh Sharma",
    role: "CEO, Client 01",
    initial: "R",
  },
  {
    text: "Their automation solutions transformed our workflow efficiency by 60%. Highly recommended for any business looking to scale operations.",
    name: "Priya Patel",
    role: "Operations Head, Client 15",
    initial: "P",
  },
  {
    text: "Professional, timely, and innovative solutions. They truly understand business needs and deliver results that matter.",
    name: "Amit Verma",
    role: "Director, Client 30",
    initial: "A",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <div className="container">
        <button className="mission-btn">Our Mission & Vision</button>

        <h2 className="heading">
          <span className="highlight">350+</span> Happy Clients Said To Us
          <br />
          <span className="sub-highlight">They Are Satisfied</span>
        </h2>

        <div className="stats">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="icon">{stat.icon}</div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="testimonial-cards">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>

              <p className="text">{item.text}</p>

              <div className="stars">★★★★★</div>

              <div className="client">
                <div className="avatar">{item.initial}</div>
                <div>
                  <h4>{item.name}</h4>
                  <p className="role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;