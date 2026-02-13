import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { removeToken, getToken } from '../services/authService';
import { billService } from '../services/billService';
import Notification from '../components/Notification';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import ConfirmPaymentModal from '../components/ConfirmPaymentModal';
import PaymentSuccessModal from '../components/PaymentSuccessModal';
import ReceiptModal from '../components/ReceiptModal';
import bLogo from '../assets/B mnemonic_PNG.png';
import logo from '../assets/logo.png';
import './PayBills.css';

interface Biller {
  id: string;
  name: string;
  inputFields: Array<{ name: string; label: string; type: string; placeholder: string }>;
}

interface Category {
  name: string;
  billers: Biller[];
}

interface Transaction {
  id: number;
  billerId: string;
  billerName: string;
  transactionRefId: string;
  amount: string;
  status: string;
  transactionDate: string;
  consumerNumber: string;
}

const PayBills: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('Broadband Postpaid');
  const [selectedBiller, setSelectedBiller] = useState<Biller | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [billData, setBillData] = useState<any>(null);
  const [fetchRequest, setFetchRequest] = useState<any>(null);
  const [showBillModal, setShowBillModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [paymentResponse, setPaymentResponse] = useState<any>(null);
  const [paymentRequest, setPaymentRequest] = useState<any>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [categoryTransactions, setCategoryTransactions] = useState<Transaction[]>([]);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  const fetchCategoryTransactions = async (category: string) => {
    try {
      const token = getToken();
      if (!token) return;
      const response = await billService.getCategoryTransactions(category, token);
      if (response.data && response.data.data) {
        setCategoryTransactions(response.data.data.slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to fetch category transactions', error);
    }
  };

  const categories: Category[] = [
    { 
      name: 'Broadband Postpaid', 
      billers: [{ 
        id: 'DUMMY0000DIG08', 
        name: 'Test Broadband',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
          { name: 'customerId', label: 'Customer ID', type: 'text', placeholder: 'h696077' }
        ]
      }] 
    },
    { 
      name: 'Electricity', 
      billers: [
        { 
          id: 'DELECTRICITY01', 
          name: 'Test Electricity',
          inputFields: [
            { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
            { name: 'customerId', label: 'Consumer Number', type: 'text', placeholder: 'Enter number' }
          ]
        }
      ] 
    },
    { 
      name: 'Fastag', 
      billers: [
        { 
          id: 'DUMMYFASTAG001', 
          name: 'Test Fastag',
          inputFields: [
            { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
            { name: 'vehicleNumber', label: 'Vehicle Number', type: 'text', placeholder: 'MH15AT6555' }
          ]
        },
        { 
          id: 'OU12BB500NATDH', 
          name: 'Fastag Alt',
          inputFields: [
            { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9892506507' },
            { name: 'vehicleRegNumber', label: 'Vehicle Registration Number', type: 'text', placeholder: 'Ts21tr5456' }
          ]
        }
      ] 
    },
    { 
      name: 'Insurance', 
      billers: [{ 
        id: 'DUMGI0000NAT01', 
        name: 'Test Insurance',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9892506507' },
          { name: 'policyNumber', label: 'Policy Number', type: 'text', placeholder: '52157852' }
        ]
      }] 
    },
    { 
      name: 'Loan Repayment', 
      billers: [{ 
        id: 'DLOANREP000001', 
        name: 'Test Loan',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9892506507' },
          { name: 'accNum', label: 'Account Number', type: 'text', placeholder: '30088743370013' }
        ]
      }] 
    },
    { 
      name: 'LPG Gas', 
      billers: [{ 
        id: 'BAPL00000GAS01', 
        name: 'Bharat Gas',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9892506507' },
          { name: 'consumerNumber', label: 'Consumer Number', type: 'text', placeholder: '90881000' },
          { name: 'distributorId', label: 'Distributor ID', type: 'text', placeholder: '13645300' }
        ]
      }] 
    },
    { 
      name: 'Mobile Postpaid', 
      billers: [{ 
        id: 'DUMMY0000DIG06', 
        name: 'Test Mobile Postpaid',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
          { name: 'mobileNumber', label: 'Account Mobile Number', type: 'tel', placeholder: '9876543211' }
        ]
      }] 
    },
    { 
      name: 'DTH', 
      billers: [{ 
        id: 'DUMMY0000DIG05', 
        name: 'Test DTH',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
          { name: 'customerId', label: 'Customer ID', type: 'text', placeholder: 'Enter ID' }
        ]
      }] 
    },
    { name: 'Agent Collection', billers: [] },
    { name: 'Cable TV', billers: [] },
    { name: 'Clubs and Associations', billers: [] },
    { name: 'Credit Card', billers: [] },
    { name: 'Donation', billers: [] },
    { name: 'eChallan', billers: [] },
    { name: 'Education Fees', billers: [] },
    { name: 'EV Recharge', billers: [] },
    { name: 'Fleet Card Recharge', billers: [] },
    { name: 'Gas', billers: [] },
    { name: 'Housing Society', billers: [] },
    { name: 'Landline Postpaid', billers: [] },
    { name: 'Municipal Services', billers: [] },
    { name: 'Municipal Taxes', billers: [] },
    { name: 'National Pension System', billers: [] },
    { name: 'NCMC Recharge', billers: [] },
    { name: 'Recurring Deposit', billers: [] },
    { name: 'Rental', billers: [] },
    { name: 'Subscription', billers: [] },
    { name: 'Water', billers: [] },
    { 
      name: 'Mobile Prepaid', 
      billers: [{ 
        id: 'OTME00005XXZ43', 
        name: 'Test Mobile Prepaid',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9892506507' },
          { name: 'a', label: 'a', type: 'text', placeholder: '10' },
          { name: 'ab', label: 'a b', type: 'text', placeholder: '20' },
          { name: 'abc', label: 'a b c', type: 'text', placeholder: '30' },
          { name: 'abcd', label: 'a b c d', type: 'text', placeholder: '40' },
          { name: 'abcde', label: 'a b c d e', type: 'text', placeholder: '50' }
        ]
      }] 
    },
    { 
      name: 'Prepaid Meter', 
      billers: [{ 
        id: 'PREP00000NAT8K', 
        name: 'Test Prepaid Meter',
        inputFields: [
          { name: 'customerMobile', label: 'Mobile Number', type: 'tel', placeholder: '9898990084' },
          { name: 'customerId', label: 'Meter Number', type: 'text', placeholder: 'Enter meter' }
        ]
      }] 
    },
  ];

  const handleFetchBill = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setBillData(null);

    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }

      const inputParams: any[] = [];
      
      if (selectedBiller!.id === 'DUMMYFASTAG001') {
        inputParams.push({
          paramName: 'Vehicle Number',
          paramValue: formData.vehicleNumber || '',
        });
      } else if (selectedBiller!.id === 'OU12BB500NATDH') {
        inputParams.push({
          paramName: 'Vehicle Registration Number',
          paramValue: formData.vehicleRegNumber || '',
        });
      } else if (selectedBiller!.id === 'DUMGI0000NAT01') {
        inputParams.push({
          paramName: 'Policy Number',
          paramValue: formData.policyNumber || '',
        });
      } else if (selectedBiller!.id === 'DLOANREP000001') {
        inputParams.push({
          paramName: 'AccNum',
          paramValue: formData.accNum || '',
        });
      } else if (selectedBiller!.id === 'DUMMY0000DIG06') {
        inputParams.push({
          paramName: 'Mobile Number',
          paramValue: formData.mobileNumber || '',
        });
      } else if (selectedBiller!.id === 'OTME00005XXZ43') {
        inputParams.push(
          { paramName: 'a', paramValue: formData.a || '10' },
          { paramName: 'a b', paramValue: formData.ab || '20' },
          { paramName: 'a b c', paramValue: formData.abc || '30' },
          { paramName: 'a b c d', paramValue: formData.abcd || '40' },
          { paramName: 'a b c d e', paramValue: formData.abcde || '50' }
        );
      } else if (selectedBiller!.id === 'BAPL00000GAS01') {
        inputParams.push(
          { paramName: 'Consumer Number', paramValue: formData.consumerNumber || '' },
          { paramName: 'Distributor ID', paramValue: formData.distributorId || '' }
        );
      } else {
        inputParams.push({
          paramName: 'CustomerId',
          paramValue: formData.customerId || '',
        });
      }

      const request = {
        agentId: 'CC01CC01513515340681',
        agentDeviceInfo: {
          ip: '192.168.2.73',
          initChannel: 'AGT',
          mac: '01-23-45-67-89-ab',
        },
        customerInfo: {
          customerMobile: formData.customerMobile || '',
          customerEmail: 'kishor.anand@avenues.info',
          customerAdhaar: '548550008000',
          customerPan: 'AAAPZ1234C',
        },
        billerId: selectedBiller!.id,
        inputParams: {
          input: inputParams,
        },
      };

      const response = await billService.fetchBill(request, token);
      
      if (response.data.errorInfo) {
        setNotification({ 
          message: response.data.errorInfo.error[0].errorMessage, 
          type: 'error' 
        });
      } else {
        setBillData(response.data);
        setFetchRequest(request);
        setShowBillModal(true);
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to fetch bill', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePayNow = async () => {
    setShowBillModal(false);
    setShowConfirmModal(true);
  };

  const handleConfirmPayment = async () => {
    setShowConfirmModal(false);
    setLoading(true);
    
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }

      // Generate payment request
      const paymentReqResponse = await billService.generatePaymentRequest(fetchRequest, billData, 'Cash', token);
      setPaymentRequest(paymentReqResponse.data);
      
      // Make payment
      const paymentRes = await billService.makePayment(paymentReqResponse.data, token);
      setPaymentResponse(paymentRes.data);
      
      if (paymentRes.data.responseCode === '000') {
        setShowSuccessModal(true);
      } else {
        setNotification({ message: paymentRes.data.responseReason || 'Payment failed', type: 'error' });
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Payment failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paybills">
      {loading && <Loader />}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <nav className="dashboard-nav">
        <div className="nav-container">
          <div className="nav-left">
            <img src={logo} alt="IND1APE" style={{ width: '35px', height: '35px', marginRight: '8px' }} />
            <h2 onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>IND1APE</h2>
          </div>
          <div className="nav-center">
            <div className="nav-item active">
              <img src={bLogo} alt="Pay Bills" className="nav-b-logo" />
              <span>Pay Bills</span>
            </div>
            <div className="nav-item" onClick={() => navigate('/transactions')}>
              <span>Transactions</span>
            </div>
          </div>
          <div className="nav-right">
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="paybills-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <img src={bLogo} alt="BBPS" className="sidebar-logo" />
            <h3>BBPS Categories</h3>
          </div>
          <ul className="category-list">
            {categories.map((category, index) => (
              <li
                key={index}
                className={`category-item ${selectedCategory === category.name ? 'active' : ''} ${category.billers.length === 0 ? 'disabled' : ''}`}
                onClick={() => {
                  if (category.billers.length > 0) {
                    setSelectedCategory(category.name);
                    setSelectedBiller(null);
                    setFormData({});
                    setBillData(null);
                    setPaymentResponse(null);
                    setCategoryTransactions([]);
                  }
                }}
              >
                {category.name}
                {category.billers.length > 0 && <span className="badge">{category.billers.length}</span>}
              </li>
            ))}
          </ul>
        </aside>

        <main className="content">
          <h2>{selectedCategory}</h2>
          
          <div className="billers-list">
            {categories
              .find(cat => cat.name === selectedCategory)
              ?.billers.map((biller, index) => (
                <div
                  key={index}
                  className={`biller-item ${selectedBiller?.id === biller.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedBiller(biller);
                    setFormData({});
                    setBillData(null);
                    setPaymentResponse(null);
                    fetchCategoryTransactions(selectedCategory);
                  }}
                >
                  <h4>{biller.name}</h4>
                  <p>{biller.id}</p>
                </div>
              ))}
          </div>

          {selectedBiller && (
            <div className="bill-form">
              <h3>Fetch Bill - {selectedBiller.name}</h3>
              <form onSubmit={handleFetchBill}>
                {selectedBiller.inputFields.map((field, index) => (
                  <div key={index} className="form-group">
                    <label>{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.name] || (selectedBiller.id === 'OTME00005XXZ43' && index > 0 ? field.placeholder : '')}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      readOnly={selectedBiller.id === 'OTME00005XXZ43' && index > 0}
                      required={selectedBiller.id === 'OTME00005XXZ43' ? index === 0 : true}
                    />
                  </div>
                ))}
                <button type="submit" className="btn-fetch" disabled={loading}>
                  {loading ? 'Fetching...' : 'Fetch Bill'}
                </button>
              </form>

              <ConfirmPaymentModal
                isOpen={showConfirmModal}
                onConfirm={handleConfirmPayment}
                onCancel={() => setShowConfirmModal(false)}
                amount={billData ? (parseInt(billData.billerResponse?.billAmount || '0') / 100).toFixed(2) : '0.00'}
                billerName={selectedBiller?.name || ''}
              />

              <PaymentSuccessModal
                isOpen={showSuccessModal}
                transactionId={paymentResponse?.txnRefId || ''}
                amount={paymentRequest ? (parseInt(paymentRequest.amountInfo.amount) / 100).toFixed(2) : '0.00'}
                onViewReceipt={() => {
                  setShowSuccessModal(false);
                  setShowReceiptModal(true);
                }}
                onClose={() => {
                  setShowSuccessModal(false);
                  setBillData(null);
                  setPaymentResponse(null);
                  setPaymentRequest(null);
                  fetchCategoryTransactions(selectedCategory);
                }}
              />

              <ReceiptModal
                isOpen={showReceiptModal}
                onClose={() => setShowReceiptModal(false)}
                receiptData={{
                  bbpsTransactionId: paymentResponse?.txnRefId || '',
                  billerId: selectedBiller?.id || '',
                  billerName: selectedBiller?.name || '',
                  customerName: billData?.billerResponse?.customerName || '',
                  customerNumber: fetchRequest?.inputParams?.input[0]?.paramValue || '',
                  billDate: billData?.billerResponse?.billDate || '',
                  billPeriod: billData?.billerResponse?.billPeriod || '',
                  billNumber: billData?.billerResponse?.billNumber || '',
                  dueDate: billData?.billerResponse?.dueDate || '',
                  billAmount: billData ? (parseInt(billData.billerResponse?.billAmount || '0') / 100).toFixed(2) : '0.00',
                  custConvFee: paymentRequest?.amountInfo?.custConvFee ? (parseInt(paymentRequest.amountInfo.custConvFee) / 100).toFixed(2) : '0.00',
                  totalAmount: paymentRequest ? (parseInt(paymentRequest.amountInfo.amount) / 100).toFixed(2) : '0.00',
                  transactionDateTime: new Date().toLocaleString(),
                  initiatingChannel: paymentRequest?.agentDeviceInfo?.initChannel || 'AGT',
                  paymentMode: paymentRequest?.paymentMethod?.paymentMode || 'Cash',
                  transactionStatus: paymentResponse?.responseReason || '',
                  approvalNumber: paymentResponse?.approvalRefNumber || 'N/A'
                }}
              />

              <Modal isOpen={showBillModal} onClose={() => setShowBillModal(false)}>
                <div className="bill-modal">
                  <h3>Bill Details</h3>
                  {billData && billData.billerResponse && (
                    <>
                      <div className="bill-detail-row">
                        <span>Customer Name:</span>
                        <strong>{billData.billerResponse.customerName}</strong>
                      </div>
                      <div className="bill-detail-row">
                        <span>Bill Number:</span>
                        <strong>{billData.billerResponse.billNumber}</strong>
                      </div>
                      <div className="bill-detail-row">
                        <span>Bill Date:</span>
                        <strong>{billData.billerResponse.billDate}</strong>
                      </div>
                      <div className="bill-detail-row">
                        <span>Due Date:</span>
                        <strong>{billData.billerResponse.dueDate}</strong>
                      </div>
                      <div className="bill-detail-row">
                        <span>Bill Period:</span>
                        <strong>{billData.billerResponse.billPeriod}</strong>
                      </div>
                      <div className="bill-detail-row total">
                        <span>Total Amount:</span>
                        <strong>₹{(parseInt(billData.billerResponse.billAmount) / 100).toFixed(2)}</strong>
                      </div>
                      <button className="btn-pay-modal" onClick={handlePayNow} disabled={loading}>
                        {loading ? 'Processing Payment...' : 'Pay Now'}
                      </button>
                    </>
                  )}
                </div>
              </Modal>

              {/* Remove old payment success section as it's now handled by modals */}

              {categoryTransactions.length > 0 && (
                <div className="category-transactions">
                  <h4>Recent {selectedCategory} Transactions</h4>
                  <table className="transactions-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Consumer</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryTransactions.map((txn) => (
                        <tr key={txn.id}>
                          <td>{new Date(txn.transactionDate).toLocaleDateString()}</td>
                          <td>{txn.consumerNumber}</td>
                          <td>₹{(parseInt(txn.amount) / 100).toFixed(2)}</td>
                          <td><span className={`status ${txn.status.toLowerCase()}`}>{txn.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PayBills;
