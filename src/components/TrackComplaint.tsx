import React, { useState } from 'react';
import axios from 'axios';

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
        `http://51.21.113.211:8080/api/v1/billavenue/complaint/track/${complaintId}`,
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
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '20px', color: '#004c8c' }}>Track Complaint Status</h2>
      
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
  );
};

export default TrackComplaint;
