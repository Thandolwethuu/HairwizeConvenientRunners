import React, { useState } from 'react';
import './Login.css';
import logo from '../assets/runners-logo.png';

export default function Login({ onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (name && email && password) {
        onRegister({ name, email, password });
        setName('');
        setEmail('');
        setPassword('');
        setIsRegistering(false);
      }
    } else {
      if (name && password) {
        onLogin(name);
      }
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="logo-container">
          <img src={logo} alt="Logo" className="logo" />
        </div>
        <h2 className="app-title">{isRegistering ? 'Register' : 'HairWize Convenient Runners'}</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {isRegistering && (
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}

          <div className="password-field">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Hide' : 'Show'}
            </span>
          </div>

          <button type="submit" className="login-btn">
            {isRegistering ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="register-link">
          {isRegistering ? (
            <>
              Already have an account?{' '}
              <span onClick={() => setIsRegistering(false)} style={{ color: 'orange', cursor: 'pointer' }}>
                Login
              </span>
            </>
          ) : (
            <>
              Not registered?{' '}
              <span onClick={() => setIsRegistering(true)} style={{ color: 'orange', cursor: 'pointer' }}>
                Sign Up
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
