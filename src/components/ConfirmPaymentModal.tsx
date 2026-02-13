import React from 'react';
import './ConfirmPaymentModal.css';

interface ConfirmPaymentModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  amount: string;
  billerName: string;
}

const ConfirmPaymentModal: React.FC<ConfirmPaymentModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  amount,
  billerName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="confirm-modal-overlay">
      <div className="confirm-modal">
        <h3>Confirm Payment</h3>
        <p>Are you sure you want to proceed with the payment?</p>
        <div className="confirm-details">
          <div className="confirm-row">
            <span>Biller:</span>
            <strong>{billerName}</strong>
          </div>
          <div className="confirm-row">
            <span>Amount:</span>
            <strong>₹{amount}</strong>
          </div>
        </div>
        <div className="confirm-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-confirm" onClick={onConfirm}>Confirm & Pay</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPaymentModal;
