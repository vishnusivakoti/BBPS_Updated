import React from 'react';
import bLogo from '../assets/B mnemonic_PNG.png';
import './ReceiptModal.css';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  receiptData: {
    bbpsTransactionId: string;
    billerId: string;
    billerName: string;
    customerName: string;
    customerNumber: string;
    billDate: string;
    billPeriod: string;
    billNumber: string;
    dueDate: string;
    billAmount: string;
    custConvFee: string;
    totalAmount: string;
    transactionDateTime: string;
    initiatingChannel: string;
    paymentMode: string;
    transactionStatus: string;
    approvalNumber: string;
  };
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, receiptData }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const receiptContent = `
========================================
         PAYMENT RECEIPT
========================================

                                    [B Assured]

B-Connect Transaction ID: ${receiptData.bbpsTransactionId}
Transaction Date & Time: ${receiptData.transactionDateTime}

----------------------------------------
BILLER INFORMATION
----------------------------------------
Biller Name: ${receiptData.billerName}
Biller ID: ${receiptData.billerId}

----------------------------------------
CUSTOMER INFORMATION
----------------------------------------
Customer Name: ${receiptData.customerName}
Customer Number: ${receiptData.customerNumber}

----------------------------------------
BILL DETAILS
----------------------------------------
Bill Number: ${receiptData.billNumber}
Bill Date: ${receiptData.billDate}
Due Date: ${receiptData.dueDate}
Bill Period: ${receiptData.billPeriod}

----------------------------------------
PAYMENT DETAILS
----------------------------------------
Bill Amount: ₹${receiptData.billAmount}
Customer Convenience Fee: ₹${receiptData.custConvFee}
Total Amount: ₹${receiptData.totalAmount}

Payment Mode: ${receiptData.paymentMode}
Initiating Channel: ${receiptData.initiatingChannel}
Transaction Status: ${receiptData.transactionStatus}
Approval Number: ${receiptData.approvalNumber}

========================================
Thank you for using One India Pay!
Powered by BBPS
========================================
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${receiptData.bbpsTransactionId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="receipt-modal-overlay" onClick={onClose}>
      <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-header">
          <h2>Payment Receipt</h2>
          <img src={bLogo} alt="B Assured" className="receipt-logo" />
        </div>

        <div className="receipt-content">
          <div className="receipt-section">
            <h3>Transaction Information</h3>
            <div className="receipt-row">
              <span>B-Connect Transaction ID:</span>
              <strong>{receiptData.bbpsTransactionId}</strong>
            </div>
            <div className="receipt-row">
              <span>Transaction Date & Time:</span>
              <strong>{receiptData.transactionDateTime}</strong>
            </div>
            <div className="receipt-row">
              <span>Transaction Status:</span>
              <strong className="status-success">{receiptData.transactionStatus}</strong>
            </div>
            <div className="receipt-row">
              <span>Approval Number:</span>
              <strong>{receiptData.approvalNumber}</strong>
            </div>
          </div>

          <div className="receipt-section">
            <h3>Biller Information</h3>
            <div className="receipt-row">
              <span>Biller Name:</span>
              <strong>{receiptData.billerName}</strong>
            </div>
            <div className="receipt-row">
              <span>Biller ID:</span>
              <strong>{receiptData.billerId}</strong>
            </div>
          </div>

          <div className="receipt-section">
            <h3>Customer Information</h3>
            <div className="receipt-row">
              <span>Customer Name:</span>
              <strong>{receiptData.customerName}</strong>
            </div>
            <div className="receipt-row">
              <span>Customer Number:</span>
              <strong>{receiptData.customerNumber}</strong>
            </div>
          </div>

          <div className="receipt-section">
            <h3>Bill Details</h3>
            <div className="receipt-row">
              <span>Bill Number:</span>
              <strong>{receiptData.billNumber}</strong>
            </div>
            <div className="receipt-row">
              <span>Bill Date:</span>
              <strong>{receiptData.billDate}</strong>
            </div>
            <div className="receipt-row">
              <span>Due Date:</span>
              <strong>{receiptData.dueDate}</strong>
            </div>
            <div className="receipt-row">
              <span>Bill Period:</span>
              <strong>{receiptData.billPeriod}</strong>
            </div>
          </div>

          <div className="receipt-section">
            <h3>Payment Details</h3>
            <div className="receipt-row">
              <span>Bill Amount:</span>
              <strong>₹{receiptData.billAmount}</strong>
            </div>
            <div className="receipt-row">
              <span>Customer Convenience Fee:</span>
              <strong>₹{receiptData.custConvFee}</strong>
            </div>
            <div className="receipt-row total-row">
              <span>Total Amount:</span>
              <strong>₹{receiptData.totalAmount}</strong>
            </div>
            <div className="receipt-row">
              <span>Payment Mode:</span>
              <strong>{receiptData.paymentMode}</strong>
            </div>
            <div className="receipt-row">
              <span>Initiating Channel:</span>
              <strong>{receiptData.initiatingChannel}</strong>
            </div>
          </div>
        </div>

        <div className="receipt-footer">
          <p>Thank you for using One India Pay!</p>
          <p className="powered-by">Powered by BBPS</p>
        </div>

        <div className="receipt-actions">
          <button className="btn-download-receipt" onClick={handleDownload}>
            Download Receipt
          </button>
          <button className="btn-print-receipt" onClick={handlePrint}>
            Print Receipt
          </button>
          <button className="btn-close-receipt" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
