import React from 'react';
import bAssuredLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import './BillDetails.css';

interface BillDetailsProps {
  billData: any;
  fetchRequest: any;
  selectedBiller: any;
  paymentMode: string;
  onPaymentModeChange: (mode: string) => void;
  onBackToEdit: () => void;
  onPayBill: () => void;
  loading: boolean;
}

const BillDetails: React.FC<BillDetailsProps> = ({
  billData,
  fetchRequest,
  selectedBiller,
  paymentMode,
  onPaymentModeChange,
  onBackToEdit,
  onPayBill,
  loading
}) => {
  return (
    <div className="bill-details-container">
      <div className="bill-header">
        <div className="bill-payment-status">Pending Payment</div>
        <img src={bAssuredLogo} alt="B Assured" className="bill-logo" />
      </div>
      <h2 className="bill-section-title">Bill Details</h2>
      
      <div className="bill-info-grid">
        <div className="bill-info-item">
          <label>Customer Name:</label>
          <span>{billData.billerResponse.customerName}</span>
        </div>
        <div className="bill-info-item">
          <label>Customer Number:</label>
          <span>{fetchRequest?.customerInfo?.customerMobile || 'N/A'}</span>
        </div>
        <div className="bill-info-item">
          <label>Biller Name:</label>
          <span>{selectedBiller?.billerName}</span>
        </div>
        {billData.billerResponse.billPeriod && (
          <div className="bill-info-item">
            <label>Bill Period:</label>
            <span>{billData.billerResponse.billPeriod}</span>
          </div>
        )}
        {billData.billerResponse.billNumber && (
          <div className="bill-info-item">
            <label>Bill Number:</label>
            <span>{billData.billerResponse.billNumber}</span>
          </div>
        )}
        {billData.billerResponse.dueDate && (
          <div className="bill-info-item">
            <label>Due Date:</label>
            <span>{billData.billerResponse.dueDate}</span>
          </div>
        )}
        {billData.billerResponse.billDate && (
          <div className="bill-info-item">
            <label>Bill Date:</label>
            <span>{billData.billerResponse.billDate}</span>
          </div>
        )}
        <div className="bill-info-item">
          <label>CCF:</label>
          <span>0</span>
        </div>
        <div className="bill-info-item ccf-note">
          <label>Customer Convenience Fees:</label>
          <span>₹0</span>
        </div>
        <div className="bill-info-item">
          <label>Payment Mode:</label>
          <select 
            className="payment-mode-select" 
            value={paymentMode} 
            onChange={(e) => onPaymentModeChange(e.target.value)}
          >
            <option value="Cash">Cash</option>
            <option value="Online">Online</option>
          </select>
        </div>
        <div className="bill-info-item bill-amount-highlight">
          <label>Bill Amount:</label>
          <span>₹{(parseInt(billData.billerResponse.billAmount) / 100).toLocaleString('en-IN')}</span>
        </div>
      </div>
      
      <div className="warning-banner">
        <span className="warning-icon">⚠️</span>
        <span>Please verify all details before making the payment. This transaction cannot be reversed.</span>
      </div>
      
      <div className="bill-actions">
        <button className="btn-ghost" onClick={onBackToEdit}>
          Back to Edit
        </button>
        <button className="btn-primary" onClick={onPayBill} disabled={loading}>
          {loading ? 'Processing...' : 'Pay Bill'}
        </button>
      </div>
    </div>
  );
};

export default BillDetails;