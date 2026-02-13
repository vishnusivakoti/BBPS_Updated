import React from 'react';
import { useNavigate } from 'react-router-dom';
import bLogo from '../assets/B mnemonic_PNG.png';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    { icon: bLogo, title: 'Pay Bills', desc: 'All bill payments', isBBPS: true },
    { icon: '💡', title: 'Electricity', desc: 'Pay electricity bills' },
    { icon: '📱', title: 'Mobile', desc: 'Recharge & postpaid' },
    { icon: '💧', title: 'Water', desc: 'Water bill payment' },
    { icon: '🔥', title: 'Gas', desc: 'LPG & pipeline gas' },
    { icon: '📺', title: 'DTH', desc: 'DTH recharge' },
    { icon: '🌐', title: 'Broadband', desc: 'Internet bills' },
    { icon: '🏦', title: 'Loan', desc: 'Loan repayment' },
    { icon: '🛡️', title: 'Insurance', desc: 'Premium payment' },
  ];

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>One India Pay</h1>
          </div>
          <nav className="nav">
            <button className="btn-secondary" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="btn-primary" onClick={() => navigate('/register')}>
              New User?
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Welcome to One India Pay</h2>
            <p>Your trusted partner for all bill payments</p>
            <button className="btn-hero" onClick={() => navigate('/register')}>
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* BBPS Services Section */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p className="section-subtitle">Powered by Bharat Bill Payment System</p>
          </div>

          <div className="services-scroll">
            <div className="services-track">
              {[...services, ...services].map((service, index) => (
                <div key={index} className={`service-card ${service.isBBPS ? 'bbps-card' : ''}`}>
                  {service.isBBPS ? (
                    <img src={service.icon as string} alt={service.title} className="service-logo" />
                  ) : (
                    <div className="service-icon">{service.icon}</div>
                  )}
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose One India Pay?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure</h3>
              <p>Bank-grade security for all transactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast</h3>
              <p>Instant bill payments and confirmations</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Multiple Options</h3>
              <p>Pay via UPI, cards, net banking & more</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 One India Pay. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
