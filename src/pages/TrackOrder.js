import React, { useState } from 'react';
import './TrackOrder.css';

export default function TrackOrder({ orders }) {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('');

  const handleTrack = (e) => {
    e.preventDefault();
    const order = orders.find(o => o.phone === phone);
    if (order) {
      setStatus(`Order for "${order.service}" is currently: ${order.status}`);
    } else {
      setStatus('No active order found for this number.');
    }
  };

  return (
    <div className="track-section">
      <h2>Track Your Order</h2>
      <form onSubmit={handleTrack} className="track-form">
        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <button type="submit">Track Order</button>
      </form>

      {status && (
        <div className="order-status">
          <h3>Order Status:</h3>
          <p>{status}</p>
        </div>
      )}
    </div>
  );
}
