import React from 'react';
import './PaymentInProgress.css';

interface PaymentInProgressProps {
  billerCategory: string;
  customerName: string;
  customerMobile: string;
  amount: number;
  txnRefId: string;
  requestId: string;
  onCheckStatus: () => void;
  onBackToHome: () => void;
}

const PaymentInProgress: React.FC<PaymentInProgressProps> = ({
  billerCategory,
  customerName,
  customerMobile,
  amount,
  txnRefId,
  requestId,
  onCheckStatus,
  onBackToHome,
}) => {
  return (
    <div className="pip-overlay">
      <div className="pip-modal">
        <div className="pip-icon">⏳</div>
        <h2>Payment In Progress</h2>
        <p className="pip-message">Your payment is being processed. Please wait...</p>
        
        <div className="pip-details">
          <div className="pip-detail-row">
            <span>Service:</span>
            <strong>{billerCategory}</strong>
          </div>
          <div className="pip-detail-row">
            <span>Customer:</span>
            <strong>{customerName}</strong>
          </div>
          <div className="pip-detail-row">
            <span>Mobile:</span>
            <strong>{customerMobile}</strong>
          </div>
          <div className="pip-detail-row">
            <span>Amount:</span>
            <strong>₹{(amount / 100).toFixed(2)}</strong>
          </div>
          <div className="pip-detail-row">
            <span>Transaction ID:</span>
            <strong>{txnRefId}</strong>
          </div>
          <div className="pip-detail-row">
            <span>Request ID:</span>
            <strong>{requestId}</strong>
          </div>
        </div>

        <div className="pip-actions">
          <button className="pip-btn-check" onClick={onCheckStatus}>
            Check Status
          </button>
          <button className="pip-btn-home" onClick={onBackToHome}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentInProgress;
