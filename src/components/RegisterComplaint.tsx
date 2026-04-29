import React, { useState } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import Notification from './Notification';
import bAssuredLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import './RegisterComplaint.css';

const RegisterComplaint: React.FC = () => {

  const [formData, setFormData] = useState({
    complaintType: 'Transaction',
    txnRefId: '',
    complaintDesc: '',
    complaintDisposition: '',
    mobileNumber: ''
  });
  const [dateRange, setDateRange] = useState({ fromDate: '', toDate: '' });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const complaintDispositions = [
    { code: 'D11', name: 'Transaction Successful, Amount Debited but services not received' },
    { code: 'D12', name: 'Transaction Successful, Amount Debited but Service Disconnected or Service Stopped' },
    { code: 'D13', name: 'Transaction Successful, Amount Debited but LPSC Late Payment Surcharge Charges add in next bill' },
    { code: 'D21', name: 'Erroneously paid in wrong account' },
    { code: 'D22', name: 'Duplicate Payment' },
    { code: 'D23', name: 'Erroneously paid the wrong amount' },
    { code: 'D31', name: 'Payment information not received from Biller or Delay in receiving payment information from the Biller' },
    { code: 'D32', name: 'Bill Paid but Amount not adjusted or still showing due amount' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotification(null);

    try {
      const token = localStorage.getItem('token');
      const requestBody = {
        complaintType: formData.complaintType,
        txnRefId: formData.txnRefId,
        complaintDesc: formData.complaintDesc,
        complaintDisposition: formData.complaintDisposition,
        customerMobile: formData.mobileNumber,
        fromDate: dateRange.fromDate,
        toDate: dateRange.toDate
      };
      
      const response = await axios.post(
        '/api/v1/billavenue/complaints/register',
        requestBody,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        if (response.data.data.errorInfo) {
          setNotification({ 
            message: response.data.data.errorInfo.error[0].errorMessage, 
            type: 'error' 
          });
        } else if (response.data.data.complaintId) {
          setNotification({ 
            message: `Complaint registered successfully! ID: ${response.data.data.complaintId}`, 
            type: 'success' 
          });
          setFormData({
            complaintType: 'Transaction',
            txnRefId: '',
            complaintDesc: '',
            complaintDisposition: '',
            mobileNumber: ''
          });
        } else {
          setNotification({ 
            message: response.data.data.responseReason || 'Complaint registration failed', 
            type: 'error' 
          });
        }
      } else {
        setNotification({ 
          message: response.data.message || 'Registration failed', 
          type: 'error' 
        });
      }
    } catch (error: any) {
      setNotification({ 
        message: error.response?.data?.message || error.message || 'Failed to register complaint', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-complaint-page">
      <Sidebar active="support" />
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="register-complaint-content">
        <div className="page-header">
          <h1>Register Complaint</h1>
          <img src={bAssuredLogo} alt="B Assured" className="page-logo" />
        </div>
        <div className="complaint-form-container">
      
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
            Mobile Number *
          </label>
          <input
            type="tel"
            value={formData.mobileNumber}
            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            placeholder="Enter mobile number"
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
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
              From Date *
            </label>
            <input
              type="date"
              value={dateRange.fromDate}
              onChange={(e) => setDateRange({ ...dateRange, fromDate: e.target.value })}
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
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
              To Date *
            </label>
            <input
              type="date"
              value={dateRange.toDate}
              onChange={(e) => setDateRange({ ...dateRange, toDate: e.target.value })}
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
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            B-Connect Transaction ID *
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
            {complaintDispositions.map((disposition) => (
              <option key={disposition.code} value={disposition.name}>
                {disposition.name}
              </option>
            ))}
          </select>
        </div>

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
      </div>
    </div>
  );
};

export default RegisterComplaint;
