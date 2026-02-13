import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        'http://51.21.113.211:8080/api/v1/auth/profile',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(response.data.data);
    } catch (err) {
      console.error('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading profile...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginBottom: '20px', color: '#004c8c' }}>Profile</h2>
        <p style={{ textAlign: 'center', color: '#666' }}>Unable to load profile</p>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '30px', color: '#004c8c' }}>Profile Details</h2>
      
      <div style={{ display: 'grid', gap: '20px', maxWidth: '600px' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>Name:</strong>
          <span>{profile.name}</span>
        </div>
        
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>Email:</strong>
          <span>{profile.email}</span>
        </div>
        
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>Phone Number:</strong>
          <span>{profile.phoneNumber}</span>
        </div>
        
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>Aadhaar:</strong>
          <span>{profile.aadhaar ? '************' : 'Not provided'}</span>
        </div>
        
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>PAN:</strong>
          <span>{profile.pan ? profile.pan.substring(0, 2) + '******' + profile.pan.substring(8) : 'Not provided'}</span>
        </div>
        
        <div style={{ display: 'flex', paddingBottom: '15px' }}>
          <strong style={{ width: '150px', color: '#004c8c' }}>Member Since:</strong>
          <span>{new Date(profile.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
