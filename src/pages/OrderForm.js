import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OrderForm.css';

export default function OrderForm({ orders, setOrders }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const navigate = useNavigate();

  const services = [
    'Food Delivery',
    'Package Pickup',
    'Courier Service',
    'Grocery Delivery',
    'Express Delivery',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !service) return;

    const newOrder = { name, phone, service, status: 'Runner Assigned' };
    setOrders([...orders, newOrder]);

    alert('Order placed successfully!');
    setName('');
    setPhone('');
    setService('');

    
    navigate('/track');
  };

  return (
    <div className="order-section">
      <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit} className="order-form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          required
        >
          <option value="" disabled>Select a Service</option>
          {services.map((s, index) => (
            <option key={index} value={s}>{s}</option>
          ))}
        </select>

        <button type="submit">Place Order</button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button
          className="btn-outline"
          onClick={() => navigate('/support')}
        >
          Contact Help
        </button>
      </div>
    </div>
  );
}
