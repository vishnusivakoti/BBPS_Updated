import React, { useEffect } from 'react';
import './PaymentSuccess.css';
import checkIcon from '../assets/icons8-check-mark-100.gif';
import Button from './Button';
import successSound from '../assets/BharatConnect MOGO 270824.mp3';
import bAssuredLogo from '../assets/B Assured Logo_PNG.png';

interface PaymentSuccessProps {
  billerCategory: string;
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  amount: number;
  txnRefId: string;
  requestId: string;
  paymentDate: string;
  onDownloadReceipt: () => void;
  onMakeAnotherPayment: () => void;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  billerCategory,
  customerName,
  customerMobile,
  customerEmail,
  amount,
  txnRefId,
  requestId,
  paymentDate,
  onDownloadReceipt,
  onMakeAnotherPayment,
}) => {
  useEffect(() => {
    const audio = new Audio(successSound);
    audio.play().catch(err => console.log('Audio play failed:', err));
  }, []);

  const maskMobile = (mobile: string) => {
    if (mobile.length >= 4) {
      return 'XXXXXX' + mobile.slice(-4);
    }
    return mobile;
  };

  return (
    <div className="ps-payment-success-overlay">
      <div className="ps-payment-success-card">
        <img src={bAssuredLogo} alt="B Assured Logo" className="ps-logo" />
        <div className="ps-success-icon">
          <img src={checkIcon} alt="Success" />
        </div>
        <h2>Payment Successful!</h2>
        <p className="ps-success-message">
          Your {billerCategory} payment has been completed successfully
        </p>

        <div className="ps-payment-details">
          <h3>Customer Details</h3>
          <div className="ps-details-grid">
            <div className="ps-detail-item">
              <span>Customer Name</span>
              <strong>{customerName}</strong>
            </div>
            <div className="ps-detail-item">
              <span>Mobile Number</span>
              <strong>{maskMobile(customerMobile)}</strong>
            </div>
            <div className="ps-detail-item">
              <span>Email</span>
              <strong>{customerEmail}</strong>
            </div>
          </div>

          <h3>Payment Details</h3>
          <div className="ps-details-grid">
            <div className="ps-detail-item">
              <span>Amount Paid</span>
              <strong>₹{(amount / 100).toFixed(2)}</strong>
            </div>
            <div className="ps-detail-item">
              <span>B-Connect Transaction ID</span>
              <strong>{txnRefId}</strong>
            </div>
            <div className="ps-detail-item">
              <span>Request ID</span>
              <strong>{requestId}</strong>
            </div>
            <div className="ps-detail-item">
              <span>Payment Date</span>
              <strong>{paymentDate}</strong>
            </div>
            <div className="ps-detail-item ps-status">
              <div className="ps-status-label">
                <span>Payment Status</span>
              </div>
              <strong className="ps-paid-badge">PAID</strong>
            </div>
          </div>
        </div>

        <div className="ps-success-actions">
          <Button
            color="#2196f3"
            hoverColor="#1976d2"
            onClick={onDownloadReceipt}
          >
            Download Receipt
          </Button>
          <Button
            color="#4caf50"
            hoverColor="#45a049"
            onClick={onMakeAnotherPayment}
          >
            Make Another Payment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
