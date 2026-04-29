import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import bAssuredLogo from '../assets_a1/B Assured Logo_PNG.png';
import RegisterComplaint from '../components/RegisterComplaint';
import TrackComplaint from '../components/TrackComplaint';
import AllComplaints from '../components/AllComplaints';
import SearchTransaction from '../components/SearchTransaction';
import Profile from '../components/Profile';

const Complaints: React.FC = () => {
  const [activeTab, setActiveTab] = useState('register');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Vertical Navbar */}
      <div style={{
        width: '250px',
        backgroundColor: '#004c8c',
        color: 'white',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
          <img src={logo} alt="IND1APE" style={{ width: '40px', height: '40px', marginRight: '10px' }} />
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>IND1APE</h2>
        </div>
        
        <nav style={{ flex: 1 }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '10px',
              backgroundColor: 'transparent',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#003d6b'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            🏠 Dashboard
          </button>

          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setActiveTab('register')}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                backgroundColor: activeTab === 'register' ? '#0066cc' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === 'register' ? 'bold' : 'normal'
              }}
            >
              📝 Register Complaint
            </button>
            <button
              onClick={() => setActiveTab('track')}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                backgroundColor: activeTab === 'track' ? '#0066cc' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === 'track' ? 'bold' : 'normal'
              }}
            >
              🔍 Track Status
            </button>
            <button
              onClick={() => setActiveTab('all')}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                backgroundColor: activeTab === 'all' ? '#0066cc' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === 'all' ? 'bold' : 'normal'
              }}
            >
              📋 All Complaints
            </button>
            <button
              onClick={() => setActiveTab('search')}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                backgroundColor: activeTab === 'search' ? '#0066cc' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === 'search' ? 'bold' : 'normal'
              }}
            >
              🔎 Search Transaction
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: activeTab === 'profile' ? '#0066cc' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === 'profile' ? 'bold' : 'normal'
              }}
            >
              👤 Profile
            </button>
          </div>
        </nav>

        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#d32f2f',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            marginTop: 'auto'
          }}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '250px', flex: 1, padding: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ margin: 0, color: '#004c8c' }}>Complaints Management</h1>
          <img src={bAssuredLogo} alt="B Assured" style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
        </div>
        
        {activeTab === 'register' && <RegisterComplaint />}
        {activeTab === 'track' && <TrackComplaint />}
        {activeTab === 'all' && <AllComplaints />}
        {activeTab === 'search' && <SearchTransaction />}
        {activeTab === 'profile' && <Profile />}
      </div>
    </div>
  );
};

export default Complaints;
