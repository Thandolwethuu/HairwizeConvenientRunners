
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <div className="footer">
      <button onClick={() => navigate('/')} className="footer-btn">Home</button>
      <button onClick={() => navigate(-1)} className="footer-btn">Back</button>
    </div>
  );
}
