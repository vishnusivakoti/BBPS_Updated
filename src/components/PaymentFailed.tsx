import React from 'react';
import './PaymentFailed.css';
import Button from './Button';

interface PaymentFailedProps {
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  amount: number;
  responseCode: string;
  responseReason: string;
  txnRefId?: string;
  requestId: string;
  paymentDate: string;
  onRetryPayment: () => void;
  onBackToHome: () => void;
}

const PaymentFailed: React.FC<PaymentFailedProps> = ({
  customerName,
  customerMobile,
  customerEmail,
  amount,
  responseCode,
  responseReason,
  txnRefId,
  requestId,
  paymentDate,
  onRetryPayment,
  onBackToHome,
}) => {
  const getStatusMessage = (code: string, reason: string) => {
    switch (code) {
      case '111':
      case '888':
        return 'Payment is being processed. Please check status after some time.';
      case '222':
      case '444':
      case '999':
        return 'Payment failed: Invalid payment amount';
      case '333':
        return 'Payment failed: Insufficient account balance';
      case '555':
        return 'Payment successful with provider';
      case '666':
      case '777':
        return 'Payment failed: System reference error';
      default:
        return reason || 'Payment validation failed';
    }
  };

  const isProcessing = responseCode === '111' || responseCode === '888';

  return (
    <div className="payment-failed-overlay">
      <div className="payment-failed-card">
        <div className={`status-icon ${isProcessing ? 'processing' : 'failed'}`}>
          {isProcessing ? '⏳' : '✕'}
        </div>
        <h2>{isProcessing ? 'Payment Processing' : 'Payment Failed'}</h2>
        <p className="failed-message">
          {getStatusMessage(responseCode, responseReason)}
        </p>

        <div className="payment-details">
          <h3>Customer Details</h3>
          <div className="details-grid">
            <div className="detail-item">
              <span>Customer Name</span>
              <strong>{customerName}</strong>
            </div>
            <div className="detail-item">
              <span>Mobile Number</span>
              <strong>{customerMobile}</strong>
            </div>
            <div className="detail-item">
              <span>Email</span>
              <strong>{customerEmail}</strong>
            </div>
          </div>

          <h3>Payment Details</h3>
          <div className="details-grid">
            <div className="detail-item">
              <span>Amount</span>
              <strong>₹{(amount / 100).toFixed(2)}</strong>
            </div>
            {txnRefId && (
              <div className="detail-item">
                <span>Transaction ID</span>
                <strong>{txnRefId}</strong>
              </div>
            )}
            <div className="detail-item">
              <span>Request ID</span>
              <strong>{requestId}</strong>
            </div>
            <div className="detail-item">
              <span>Payment Date</span>
              <strong>{paymentDate}</strong>
            </div>
            <div className="detail-item">
              <span>Response Code</span>
              <strong>{responseCode}</strong>
            </div>
            <div className="detail-item status">
              <span>Payment Status</span>
              <strong className={`status-badge ${isProcessing ? 'processing' : 'failed'}`}>
                {isProcessing ? 'PROCESSING' : 'FAILED'}
              </strong>
            </div>
          </div>
        </div>

        <div className="failed-actions">
          <Button color="#6c757d" hoverColor="#5a6268" onClick={onBackToHome}>
            Back to Home
          </Button>
          {!isProcessing && (
            <Button color="#ff9800" hoverColor="#f57c00" onClick={onRetryPayment}>
              Retry Payment
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
