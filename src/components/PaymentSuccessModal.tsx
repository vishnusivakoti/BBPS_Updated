import React, { useEffect, useRef } from 'react';
import bLogo from '../assets/B mnemonic_PNG.png';
import sonicAudio from '../assets/BharatConnect MOGO 270824.mp3';
import './PaymentSuccessModal.css';

interface PaymentSuccessModalProps {
  isOpen: boolean;
  transactionId: string;
  amount: string;
  onViewReceipt: () => void;
  onClose: () => void;
}

const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({
  isOpen,
  transactionId,
  amount,
  onViewReceipt,
  onClose,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isOpen && audioRef.current) {
      audioRef.current.volume = 1.0;
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log('Audio autoplay prevented. User interaction required:', err);
          // Try playing after a small delay
          setTimeout(() => {
            audioRef.current?.play().catch(e => console.log('Retry failed:', e));
          }, 100);
        });
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="success-modal-overlay">
      <div className="success-modal">
        <div className="success-animation">
          <div className="checkmark-circle">
            <div className="checkmark"></div>
          </div>
        </div>
        
        <h2 className="success-title">Payment Successful!</h2>
        
        <div className="b-assured-section">
          <img src={bLogo} alt="B Assured" className="b-assured-logo" />
          <p className="b-assured-text">B Assured</p>
        </div>

        <div className="success-details">
          <div className="detail-item">
            <span>BBPS Transaction ID</span>
            <strong>{transactionId}</strong>
          </div>
          <div className="detail-item">
            <span>Amount Paid</span>
            <strong>₹{amount}</strong>
          </div>
        </div>

        <div className="success-actions">
          <button className="btn-view-receipt" onClick={onViewReceipt}>
            View Receipt
          </button>
          <button className="btn-close-success" onClick={onClose}>
            Close
          </button>
        </div>

        <audio ref={audioRef} preload="auto">
          <source src={sonicAudio} type="audio/mpeg" />
        </audio>
      </div>
    </div>
  );
};

export default PaymentSuccessModal;
