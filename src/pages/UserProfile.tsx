import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../services/authService';
import { userService } from '../services/userService';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import Notification from '../components/Notification';
import './UserProfile.css';

interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  role: string;
  encryptedAadhaar: string;
  encryptedPan: string;
}

const UserProfile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const userIdStr = localStorage.getItem('userId');
      if (!userIdStr) {
        setNotification({ message: 'User ID not found. Please login again.', type: 'error' });
        setTimeout(() => navigate('/login'), 2000);
        return;
      }
      const userId = parseInt(userIdStr);
      const userData = await userService.getUser(userId, token);
      setUser(userData);
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to fetch user', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-profile">
      <Sidebar active="account" />
      {loading && <Loader />}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="user-profile-content">
        <h1>My Profile</h1>
        {user && (
          <div className="profile-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={user.name}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={user.email}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={user.phoneNumber}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Aadhaar Number</label>
              <input
                type="text"
                value={user.encryptedAadhaar || 'Not provided'}
                disabled
              />
            </div>
            <div className="form-group">
              <label>PAN Number</label>
              <input
                type="text"
                value={user.encryptedPan || 'Not provided'}
                disabled
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
