// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';

// Pages
import Login from './pages/Login';
import Services from './pages/Services';
import OrderForm from './pages/OrderForm';
import TrackOrder from './pages/TrackOrder';
import Support from './pages/Support';
import Feedback from './pages/Feedback';

// Components
import Footer from './components/Footer';

// Logo
import runnersIcon from './assets/runners-logo.png';

function App() {
  const [orders, setOrders] = useState([]); // store all orders

  return (
    <Router>
      <div className="App">
        {/* Navigation Bar */}
        <nav className="navbar">
          <Link to="/" className="logo">
            <img src={runnersIcon} alt="Convenient Runners" />
            Convenient Runners
          </Link>

          <ul className="nav-links">
            <li><Link to="/">Login</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/order">Place Order</Link></li>
            <li><Link to="/track">Track Order</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
          </ul>
        </nav>

        {/* Main Content */}
        <main style={{ paddingBottom: '80px' }}> {/* padding so footer doesn't cover content */}
          <Routes>
            <Route path="/" element={<LoginWrapper />} />
            <Route path="/services" element={<Services />} />
            <Route path="/order" element={<OrderForm orders={orders} setOrders={setOrders} />} />
            <Route path="/track" element={<TrackOrder orders={orders} />} />
            <Route path="/support" element={<Support />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

// Wrapper component for Login to handle navigation & success message
function LoginWrapper() {
  const navigate = useNavigate();
  const [loginMessage, setLoginMessage] = useState('');

  const handleLogin = (username) => {
    setLoginMessage(`${username} has successfully logged in!`);
    setTimeout(() => navigate('/services'), 1000);
  };

  const handleRegister = (userData) => {
    alert(`Registered successfully!\nName: ${userData.name}\nEmail: ${userData.email}`);
  };

  return (
    <div>
      {loginMessage && (
        <div style={{ textAlign: 'center', margin: '1rem', color: 'green', fontWeight: 'bold' }}>
          {loginMessage}
        </div>
      )}
      <Login onLogin={handleLogin} onRegister={handleRegister} />
    </div>
  );
}

export default App;
