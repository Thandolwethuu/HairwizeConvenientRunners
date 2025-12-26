import React from 'react';
import './Support.css';

export default function Support() {
  const runners = [
    { name: "Nqubeko Mseleku", location: "Cape Town(Rise student living)", phone: "+27 82 123 4567" },
    { name: "Thabo Ngcobo", location: "Cape Town(D6 campus)", phone: "+27 83 987 6543" },
    { name: "Langelihle Johnson", location: "Cape Town(CBD)", phone: "+27 84 555 8899" },
  ];

  return (
    <div className="support-section">
      <h2>Available Runners for Assistance</h2>
      <div className="runners-cards">
        {runners.map((r) => (
          <div key={r.name} className="runner-card">
            <h3>{r.name}</h3>
            <p><strong>Location:</strong> {r.location}</p>
            <p><strong>Phone:</strong> <a href={`tel:${r.phone}`}>{r.phone}</a></p>
          </div>
        ))}
      </div>

      <div className="contact-email">
        <h3>Contact Convenient Runners</h3>
        <p>
          For general queries or issues, email us at:{" "}
          <a href="mailto:support@convenientrunners.com">support@Hairwizeconvenientrunners.com</a>
        </p>
      </div>
    </div>
  );
}
