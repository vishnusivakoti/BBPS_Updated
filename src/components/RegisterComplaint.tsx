import React, { useState } from 'react';
import axios from 'axios';

const RegisterComplaint: React.FC = () => {
  const [formData, setFormData] = useState({
    complaintType: 'Transaction',
    txnRefId: '',
    complaintDesc: '',
    complaintDisposition: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://51.21.113.211:8080/api/v1/billavenue/complaint/register',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setMessage(`✅ Complaint registered! ID: ${response.data.data.complaintId || 'Pending'}`);
        setFormData({
          complaintType: 'Transaction',
          txnRefId: '',
          complaintDesc: '',
          complaintDisposition: ''
        });
      } else {
        setMessage(`❌ ${response.data.data.errorInfo?.error[0]?.errorMessage || 'Registration failed'}`);
      }
    } catch (error: any) {
      setMessage(`❌ Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '20px', color: '#004c8c' }}>Register Complaint</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Complaint Type *
          </label>
          <select
            value={formData.complaintType}
            onChange={(e) => setFormData({ ...formData, complaintType: e.target.value })}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          >
            <option value="Transaction">Transaction</option>
            <option value="Service">Service</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Transaction Reference ID *
          </label>
          <input
            type="text"
            value={formData.txnRefId}
            onChange={(e) => setFormData({ ...formData, txnRefId: e.target.value })}
            placeholder="e.g., CC016042BAAG00044827"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Complaint Description *
          </label>
          <textarea
            value={formData.complaintDesc}
            onChange={(e) => setFormData({ ...formData, complaintDesc: e.target.value })}
            placeholder="Describe your complaint..."
            rows={4}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px',
              resize: 'vertical'
            }}
            required
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Complaint Disposition *
          </label>
          <select
            value={formData.complaintDisposition}
            onChange={(e) => setFormData({ ...formData, complaintDisposition: e.target.value })}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          >
            <option value="">Select disposition</option>
            <option value="Transaction Successful, Amount Debited but services not received">
              Amount Debited but Service Not Received
            </option>
            <option value="Transaction Failed but Amount Debited">
              Transaction Failed but Amount Debited
            </option>
            <option value="Wrong Amount Debited">Wrong Amount Debited</option>
            <option value="Duplicate Transaction">Duplicate Transaction</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {message && (
          <div style={{
            padding: '12px',
            marginBottom: '20px',
            backgroundColor: message.startsWith('✅') ? '#d4edda' : '#f8d7da',
            color: message.startsWith('✅') ? '#155724' : '#721c24',
            borderRadius: '5px',
            border: `1px solid ${message.startsWith('✅') ? '#c3e6cb' : '#f5c6cb'}`
          }}>
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: loading ? '#ccc' : '#004c8c',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Submitting...' : 'Register Complaint'}
        </button>
      </form>
    </div>
  );
};

export default RegisterComplaint;
