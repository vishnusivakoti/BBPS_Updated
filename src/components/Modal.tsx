import React from 'react';
import bharatConnectLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={bharatConnectLogo} alt="Bharat Connect" className="modal-logo" />
        {children}
      </div>
    </div>
  );
};

export default Modal;
