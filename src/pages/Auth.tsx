import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, saveToken } from '../services/authService';
import Notification from '../components/Notification';
import './AuthNew.css';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    aadhaar: '',
    pan: '',
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authService.login(loginData);
      saveToken(response.data.token);
      localStorage.setItem('userId', response.data.userId.toString());
      localStorage.setItem('userName', response.data.name);
      localStorage.setItem('userEmail', response.data.email);
      setNotification({ message: 'Login successful!', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error: any) {
      setNotification({ message: error.message || 'Login failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      setNotification({ message: 'Passwords do not match', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      const { confirmPassword, ...dataToSend } = registerData;
      const response = await authService.register(dataToSend);
      saveToken(response.data.token);
      localStorage.setItem('userId', response.data.userId.toString());
      localStorage.setItem('userName', response.data.name);
      localStorage.setItem('userEmail', response.data.email);
      setNotification({ message: 'Registration successful!', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error: any) {
      setNotification({ message: error.message || 'Registration failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-body">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="auth-container">
        <div className="tab-header">
          <div className={activeTab === 'signin' ? 'active' : ''} onClick={() => setActiveTab('signin')}>
            Sign In
          </div>
          <div className={activeTab === 'signup' ? 'active' : ''} onClick={() => setActiveTab('signup')}>
            Sign Up
          </div>
        </div>

        <div className="form-container">
          <h2 className="form-heading">{activeTab === 'signin' ? 'Sign In' : 'Sign Up'}</h2>

          {/* Sign In Form */}
          <form className={activeTab === 'signin' ? 'active' : ''} onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Sign Up Form */}
          <form className={activeTab === 'signup' ? 'active' : ''} onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number (10 digits)"
              pattern="[6-9][0-9]{9}"
              value={registerData.phoneNumber}
              onChange={(e) => setRegisterData({ ...registerData, phoneNumber: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Aadhaar Number (12 digits)"
              pattern="[0-9]{12}"
              value={registerData.aadhaar}
              onChange={(e) => setRegisterData({ ...registerData, aadhaar: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="PAN Number"
              pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
              value={registerData.pan}
              onChange={(e) => setRegisterData({ ...registerData, pan: e.target.value.toUpperCase() })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              minLength={8}
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;
