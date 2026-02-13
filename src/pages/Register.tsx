import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, saveToken } from '../services/authService';
import Notification from '../components/Notification';
import './Auth.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState<'user' | 'retailer' | 'distributor' | 'super-distributor' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
    aadhaar: '',
    pan: '',
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleUserTypeSelect = (type: 'user' | 'retailer' | 'distributor' | 'super-distributor') => {
    if (type !== 'user') {
      setNotification({ message: 'Coming Soon!', type: 'info' });
      return;
    }
    setUserType(type);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.register(formData);
      saveToken(response.data.token);
      setNotification({ message: 'Registration successful!', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error: any) {
      setNotification({ message: error.message || 'Registration failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (!userType) {
    return (
      <div className="auth-page">
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
        <div className="auth-container">
          <div className="auth-card">
            <h2>Select User Type</h2>
            <div className="user-type-grid">
              <div className="user-type-card" onClick={() => handleUserTypeSelect('user')}>
                <div className="user-type-icon">👤</div>
                <h3>User</h3>
                <p>Regular customer</p>
              </div>
              <div className="user-type-card" onClick={() => handleUserTypeSelect('retailer')}>
                <div className="user-type-icon">🏪</div>
                <h3>Retailer</h3>
                <p>Business partner</p>
              </div>
              <div className="user-type-card" onClick={() => handleUserTypeSelect('distributor')}>
                <div className="user-type-icon">📦</div>
                <h3>Distributor</h3>
                <p>Regional partner</p>
              </div>
              <div className="user-type-card" onClick={() => handleUserTypeSelect('super-distributor')}>
                <div className="user-type-icon">🏆</div>
                <h3>Super Distributor</h3>
                <p>Master partner</p>
              </div>
            </div>
            <p className="auth-link">
              <span onClick={() => navigate('/')}>Back to Home</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="auth-container">
        <div className="auth-card">
          <button className="btn-back" onClick={() => setUserType(null)}>← Back</button>
          <h2>Register as {userType === 'user' ? 'User' : userType}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                pattern="[6-9][0-9]{9}"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                minLength={8}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Aadhaar Number</label>
              <input
                type="text"
                pattern="[0-9]{12}"
                value={formData.aadhaar}
                onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>PAN Number</label>
              <input
                type="text"
                pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                value={formData.pan}
                onChange={(e) => setFormData({ ...formData, pan: e.target.value.toUpperCase() })}
                required
              />
            </div>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>
          <p className="auth-link">
            <span onClick={() => navigate('/')}>Back to Home</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
