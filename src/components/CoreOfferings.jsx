import React from "react";
import "./CoreOfferings.css";

const CoreOfferings = () => {
  return (
    <section className="offerings-section">
      <div className="container">

     
        <div className="heading">
          <h2>
            Business Automation & Custom Software Solutions
          </h2>
          <h3>Core Offerings</h3>
          <p>Transform your business with intelligent automation</p>
        </div>

       
        <div className="content-area">

      
          <div className="image-area">
            <img src="./src/assets/person.webp" alt="business" />
            <button className="contact-btn">Contact Us →</button>
          </div>

          <div className="text-area">

        
            <h4>Google Sheets Automation</h4>
            <ul>
              <li>Automate manual workflows using Google Apps Script</li>
              <li>Real-time data sync between sheets, dashboards, and forms</li>
              <li>Auto PDF generation, email triggers, imports/exports</li>
              <li>Custom ERP & MIS Systems</li>
              <li>Tailored ERP solutions for SMEs and manufacturers</li>
              <li>Modules: Order, Inventory, Purchase, Sales, Dispatch, HR</li>
              <li>WhatsApp API Integrations</li>
              <li>Auto replies, reminders, and notifications</li>
              <li>Integration with Google Sheets or your CRM</li>
            </ul>

      
            <h4>Dynamic Web Applications</h4>
            <ul>
              <li>Modern websites using React.js, Next.js & Node.js</li>
              <li>Admin panels with real-time reporting</li>
              <li>Field Team Automation Tools</li>
              <li>Sales activity tracking & quotation flow</li>
              <li>Mobile-friendly dashboards</li>
            </ul>

         
            <h4>Voice-to-Text Automation</h4>
            <ul>
              <li>Convert WhatsApp voice into structured text</li>
              <li>PDF & Excel document automation</li>
              <li>Create formatted invoices & quotations dynamically</li>
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CoreOfferings;