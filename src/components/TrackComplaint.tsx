import React, { useState } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import bAssuredLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import './TrackComplaint.css';

const TrackComplaint: React.FC = () => {

  const [complaintId, setComplaintId] = useState('');
  const [loading, setLoading] = useState(false);
  const [complaint, setComplaint] = useState<any>(null);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setComplaint(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `/api/v1/billavenue/complaints/track/${complaintId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setComplaint(response.data.data);
      } else {
        setError(response.data.data.errorInfo?.error[0]?.errorMessage || 'Complaint not found');
      }
    } catch (err: any) {
      if (err.response?.status === 403) {
        setError('Complaint tracking is not available. Please contact support.');
      } else {
        setError('Complaint not found');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="track-complaint-page">
      <Sidebar active="tickets" />
      <div className="track-complaint-content">
        <div className="page-header">
          <h1>Track Complaint Status</h1>
          <img src={bAssuredLogo} alt="B Assured" className="page-logo" />
        </div>
        <div className="track-form-container">
      
      <form onSubmit={handleTrack} style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            placeholder="Enter Complaint ID"
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px 30px',
              backgroundColor: loading ? '#ccc' : '#004c8c',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Tracking...' : 'Track'}
          </button>
        </div>
      </form>

      {error && (
        <div style={{
          padding: '12px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          borderRadius: '5px',
          border: '1px solid #f5c6cb',
          marginBottom: '20px'
        }}>
          ❌ {error}
        </div>
      )}

      {complaint && (
        <div style={{
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '1px solid #dee2e6'
        }}>
          <h3 style={{ marginBottom: '15px', color: '#004c8c' }}>Complaint Details</h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div><strong>Complaint ID:</strong> {complaint.complaintId}</div>
            <div><strong>Status:</strong> <span style={{
              padding: '4px 12px',
              backgroundColor: complaint.complaintStatus === 'OPEN' ? '#ffc107' : '#28a745',
              color: 'white',
              borderRadius: '4px',
              fontSize: '14px'
            }}>{complaint.complaintStatus}</span></div>
            <div><strong>Assigned To:</strong> {complaint.complaintAssigned || 'Not Assigned'}</div>
            <div><strong>Response Code:</strong> {complaint.responseCode}</div>
            <div><strong>Response Reason:</strong> {complaint.responseReason}</div>
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default TrackComplaint;
