import React, { useState } from 'react';
import './Services.css';

export default function Services() {
  const services = [
    { name: "Food Delivery", details: "We pick up food orders from Steers, KFC, Debonairs right to your doorstep." },
    { name: "Package Pickup", details: "We collect your packages and deliver safely to the address you choose." },
    { name: "Courier Service", details: "Fast courier service for documents and parcels within your city." },
    { name: "Grocery Delivery", details: "We shop and deliver groceries from your favorite stores right to you." },
    { name: "Express Delivery", details: "Urgent deliveries handled quickly and reliably by our runners." }
  ];

  const [activeService, setActiveService] = useState(null);
  const toggleService = (name) => setActiveService(activeService === name ? null : name);

  return (
    <div className="services-section">
      <h2>Our Services</h2>
      <div className="services-cards">
        {services.map((s) => (
          <div key={s.name} className="service-card">
            <button className="service-btn" onClick={() => toggleService(s.name)}>
              {s.name}
            </button>
            {activeService === s.name && <p className="service-details">{s.details}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
