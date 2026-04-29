import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

/** Imported assets from src/assets_a1 */
import logo from '../assets_a1/logo.png';
import recharge1 from '../assets_a1/recharge1.png';
import promo1 from '../assets_a1/Promo1.png';
import promo2 from '../assets_a1/Promo2.png';
import promo3 from '../assets_a1/Promo3.png';
import recharge from '../assets_a1/recharge.png';
import electricPay from '../assets_a1/Electric pay.png';
import dth from '../assets_a1/DTH.png';
import creditPay from '../assets_a1/credit pay.png';
import broadband from '../assets_a1/BroadBand.png';
import insurance from '../assets_a1/insurance.png';
import offers from '../assets_a1/offers.png';
import stores from '../assets_a1/stores.png';
import aepsBeps from '../assets_a1/aeps&beps.mp4';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const elements = document.querySelectorAll('.card, .pill, .greeting, .subtext, .p1-row, .qa, .right-panel');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    elements.forEach(el => observer.observe(el));

    const services = document.querySelectorAll('.svc');
    const svcObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        } else {
          entry.target.classList.remove('animate');
        }
      });
    }, { threshold: 0.2 });
    services.forEach(svc => svcObserver.observe(svc));

    const banners = document.querySelectorAll('.sub-banner');
    const bannerObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        } else {
          entry.target.classList.remove('animate');
        }
      });
    }, { threshold: 0.3 });
    banners.forEach(banner => bannerObserver.observe(banner));

    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
      const aboutObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          } else {
            entry.target.classList.remove('animate');
          }
        });
      }, { threshold: 0.2 });
      aboutObserver.observe(aboutSection);
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    menuToggle?.addEventListener('click', () => {
      nav?.classList.toggle('show');
    });

    let lastScrollY = window.scrollY;
    const appbar = document.querySelector('.appbar');
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        appbar?.classList.add('hide');
      } else {
        appbar?.classList.remove('hide');
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handlePartnerClick = () => {
    document.getElementById('partner-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="lp-container">
      <header className="appbar">
        <div className="row">
          {/* Updated: imported logo */}
          <img src={logo} className="logo" alt="Logo" />
          <div className="brand">
            <div className="name">
              <span className="logo-navy">ind1a</span><span className="logo-orange">pe</span>
            </div>
          </div>
          <button className="menu-toggle" aria-label="Toggle menu">☰</button>
          <nav className="nav">
            <ul className="nav-list">
              <li className="dropdown">
                <a href="#">Recharge & Bills ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#svc-grid">Mobile Recharge</a></li>
                  <li><a href="#svc-grid">Electricity</a></li>
                  <li><a href="#svc-grid">DTH</a></li>
                  <li><a href="#svc-grid">Broadband</a></li>
                  <li><a href="#svc-grid">Credit Card</a></li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="#">Payments & Services ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#">BBPS (Bill Payments)</a></li>
                </ul>
              </li>
              <li className="dropdown">
                <a href="#">Company ▾</a>
                <ul className="dropdown-menu">
                  <li><a href="#about">About</a></li>
                  <li><a href="#partner-section">Partner With Us</a></li>
                </ul>
              </li>
              <li>
                <button className="btn-signin" onClick={() => navigate('/login')}>
                  <span className="avatar">👤</span>
                  <span className="text">Sign In</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="glow left"></div>
        <div className="glow right"></div>

        <div className="card">
          <div className="top">
            <div className="left">
              <div className="pill">Bharath Connect Enabled</div>
              <div className="greeting">Hi, Smart Saver 👋</div>
              <div className="subtext">Recharge, pay bills, and much more — all in one place.</div>

              <div className="p1-row">
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: 'black' }}>Grow with ind1ape</div>
                  <div className="p1">Partner with us and reach <span>millions of users.</span></div>
                </div>
                <button className="add-money" onClick={handlePartnerClick}>Partner With Us</button>
              </div>

              <div className="quick-grid">
                <div className="qa">
                  <div className="icon">
                    {/* Updated: imported image */}
                    <img src={recharge1} alt="Bills" />
                  </div>
                  <div>
                    <div className="label">Bills</div>
                    <div className="small">Recharge and Pay Bills</div>
                  </div>
                </div>

                <div className="qa">
                  <div className="icon"><img src="https://cdn-icons-png.flaticon.com/128/3039/3039591.png" alt="Send Money" /></div>
                  <div>
                    <div className="label">Send Money</div>
                    <div className="small">UPI & Bank</div>
                  </div>
                </div>

                <div className="qa">
                  <div className="icon"><img src="https://cdn-icons-png.flaticon.com/128/1936/1936112.png" alt="Wallet" /></div>
                  <div>
                    <div className="label">Wallet</div>
                    <div className="small">Top up</div>
                  </div>
                </div>

                <div className="qa">
                  <div className="icon"><img src="https://cdn-icons-png.flaticon.com/128/5566/5566864.png" alt="Passbook" /></div>
                  <div>
                    <div className="label">Passbook</div>
                    <div className="small">History</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginLeft: '18px', flexDirection: 'column' }}>
              <div className="right-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--orange)', fontWeight: 800 }}>Services</span>
                </div>
                <hr style={{ border: 0, borderTop: '1px solid var(--navy-100)', margin: '12px 0' }} />
                <div>
                  <h4 style={{ margin: '0 0 6px', fontSize: '14px', color: 'var(--navy)' }}>Bharath Connect</h4>
                  <p style={{ margin: '0 0 10px', fontSize: '12px', color: '#5a6d7a' }}>
                    Pay utility, telecom, DTH, and other bills quickly via Bharat Connect.
                  </p>
                  <center><a className="pay-btn1" href="#svc-grid" style={{width:'50%'}}>Pay Bills Now</a></center>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="space"></div>

        <section className="promo-cards section">
          <div className="promo-grid">
            <div className="promo">
              <div className="bg-gradient"></div>
              <div className="stars">
                <span className="star">★</span>
                <span className="star">★</span>
              </div>
              <div className="promo-content">
                <div className="promo-text">
                  <h3>Fast & Secure Payments</h3>
                  <p>Pay anyone instantly with 100% secure UPI powered by SpbS.</p>
                  <button className="promo-btn">Get Started →</button>
                </div>
                <div className="promo-img">
                  {/* Updated: imported image */}
                  <img src={promo1} alt="Mobile mockup" />
                </div>
              </div>
            </div>

            <div className="promo">
              <div className="bg-gradient"></div>
              <div className="stars">
                <span className="star">★</span>
                <span className="star">★</span>
              </div>
              <div className="promo-content">
                <div className="promo-text">
                  <h3>Track Your Expenses</h3>
                  <p>Download monthly statements in Excel/PDF and stay in control.</p>
                  <button className="promo-btn">Download Now →</button>
                </div>
                <div className="promo-img">
                  {/* Updated: imported image */}
                  <img src={promo2} alt="Mobile mockup" />
                </div>
              </div>
            </div>

            <div className="promo">
              <div className="bg-gradient"></div>
              <div className="stars">
                <span className="star">★</span>
                <span className="star">★</span>
              </div>
              <div className="promo-content">
                <div className="promo-text">
                  <h3>One Wallet, Many Uses</h3>
                  <p>Recharge, pay bills, shop online — all with your SpbS wallet.</p>
                  <button className="promo-btn">Try It Today →</button>
                </div>
                <div className="promo-img">
                  {/* Updated: imported image */}
                  <img src={promo3} alt="Mobile mockup" />
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="section1" id="svc-grid">
          <div className="hdr">
            <h3 style={{ margin: '10px', color: 'var(--navy)', fontSize: '25px' }}>Recharge & Pay Bills</h3>
          </div>

          <div className="svc-grid">
            <div className="svc">
              <div className="ico"><img src={recharge} alt="Mobile Recharge" /></div>
              <div className="label">Mobile Recharge</div>
              <div className="meta">Quick</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={electricPay} alt="Electricity" /></div>
              <div className="label">Electricity</div>
              <div className="meta">Bills</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={dth} alt="DTH" /></div>
              <div className="label">DTH</div>
              <div className="meta">Recharge</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={creditPay} alt="Credit Card" /></div>
              <div className="label">Credit Card</div>
              <div className="meta">Pay</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={broadband} alt="Broadband" /></div>
              <div className="label">Broadband</div>
              <div className="meta">Monthly</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={insurance} alt="Insurance" /></div>
              <div className="label">Insurance</div>
              <div className="meta">Safe</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={offers} alt="Offers" /></div>
              <div className="label">Offers</div>
              <div className="meta">Deals</div>
            </div>

            <div className="svc">
              <div className="ico"><img src={stores} alt="Stores" /></div>
              <div className="label">Stores</div>
              <div className="meta">Nearby</div>
            </div>
          </div>

          <div className="banner">
            <div className="banner-content">
              <img src="https://cdn-icons-png.flaticon.com/128/16361/16361972.png" className="banner-icon" alt="Icon" />
              <div className="banner-text">
                <h4>Smart Payments, Easy Life ✨</h4>
                <p>Recharge your mobile, pay electricity bills, or shop online — all in one secure place.</p>
                <button className="banner-btn">Start Your Recharge →</button>
              </div>
            </div>
          </div>
        </section>

        <section className="sub-banner">
          <div className="sub-banner-left">
            <h1>Bharath Connect — Fast, Secure & Easy Payments</h1>
            <p>Offer doorstep banking and bill payments with instant settlements. Bharath Connect for bill collections.</p>
            <div className="sub-btn-row">
              <a href="#about" className="btn btn--aeps">Know More</a>
            </div>
          </div>

          <div className="video-card">
            <video autoPlay muted loop playsInline>
              {/* Updated: imported video */}
              <source src={aepsBeps} type="video/mp4" />
            </video>
          </div>
        </section>

        <section className="section">
          <div className="hdr">
            <h3 style={{ margin: 0, color: 'var(--navy)', fontSize: '16px' }}>Trending Offers</h3>
          </div>

          <div className="offers">
            <div className="offer">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'var(--orange)', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800 }}>R</div>
                <div>
                  <h4>₹50 cashback on first mobile recharge</h4>
                  <p>Use code FIRST50 on ₹199+</p>
                </div>
              </div>
            </div>

            <div className="offer">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'var(--navy)', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800 }}>E</div>
                <div>
                  <h4>Get 10% off on electricity bill</h4>
                  <p>Valid for new users • Up to ₹100</p>
                </div>
              </div>
            </div>

            <div className="offer">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'linear-gradient(180deg,var(--orange),#d66f00)', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800 }}>B</div>
                <div>
                  <h4>Earn rewards on every bill payment</h4>
                  <p>Scratch cards up to ₹1,000</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-flow">
            <div className="about-content">
              <h1>About Our Platform</h1>
              <p>
                We provide a seamless and secure digital payment ecosystem designed for both individual users and agents.
                From the moment of registration, users experience a guided journey that ensures compliance, security, and convenience.
              </p>
              <center><a className="aboutbtn" href="#partner-section">Partner With Us</a></center>
            </div>
          </div>
        </section>

        <section className="partner-section" id="partner-section">
          <div className="partner-header">
            <h2>Partner With Us</h2>
            <p>Grow your business by offering digital financial services like Bharath Connect Bill Payments. Join hands with OneIndia Pay and earn commissions on every transaction.</p>
          </div>

          <div className="partner-services-wrapper">
            <div className="partner-services">
              <div className="service-card">
                <div className="icon-wrap">⚡</div>
                <h3>Electricity Bills</h3>
                <p>Collect electricity bill payments from all major boards.</p>
                <span className="badge">High Volume</span>
              </div>

              <div className="service-card">
                <div className="icon-wrap">📡</div>
                <h3>DTH Recharge</h3>
                <p>Recharge Tata Play, Airtel, Dish TV and more.</p>
                <span className="badge">Fast Settlement</span>
              </div>

              <div className="service-card">
                <div className="icon-wrap">🌐</div>
                <h3>Broadband & Landline</h3>
                <p>Accept telecom & broadband bill payments.</p>
                <span className="badge">All Operators</span>
              </div>

              <div className="service-card">
                <div className="icon-wrap">💧</div>
                <h3>Water Bills</h3>
                <p>Municipal water bill collection services.</p>
                <span className="badge">Utility Service</span>
              </div>

              <div className="service-card">
                <div className="icon-wrap">🚗</div>
                <h3>FASTag Recharge</h3>
                <p>Recharge FASTag wallets instantly.</p>
                <span className="badge">Instant Update</span>
              </div>

              <div className="service-card">
                <div className="icon-wrap">🔥</div>
                <h3>Gas Bill Payments</h3>
                <p>Pipeline & LPG gas bill payments.</p>
                <span className="badge">Secure Network</span>
              </div>
            </div>
          </div>

          <div className="partner-cta">
            <button className="btn btn--partner">Become a Partner</button>
          </div>
        </section>
      </section>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-left">© ind1a<span className="logo-orange">pe</span></div>
          <div className="footer-right"></div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;