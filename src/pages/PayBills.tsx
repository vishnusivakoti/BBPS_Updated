import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../services/authService';
import { billService } from '../services/billService';
import Sidebar from '../components/Sidebar';
import Notification from '../components/Notification';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import PaymentSuccess from '../components/PaymentSuccess';
import PaymentInProgress from '../components/PaymentInProgress';
import PaymentFailed from '../components/PaymentFailed';
import BillDetails from '../components/BillDetails';
import { 
  IconBolt, IconDeviceMobile, IconDeviceMobileMessage, IconSatellite, IconWifi,
  IconGasStation, IconCreditCard, IconCash, IconShieldCheck, IconBarrierBlock,
  IconDeviceMobileCharging, IconUserCheck, IconBuilding, IconBuildingCommunity,
  IconFileDescription, IconGauge, IconTicket, IconReportMoney, IconDroplet,
  IconDeviceTv, IconSchool, IconHome, IconReload, IconHeartHandshake, IconChargingPile
} from '@tabler/icons-react';
import bharatConnectLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import telephoneIcon from '../assets/telephone.png';
import gasCylinderIcon from '../assets/gas-cylinder.png';
import bAssuredLogo from '../assets_a1/B Assured Logo_PNG.png';
import './PayBills.css';

interface ApiBiller {
  billerId: string;
  billerName: string;
  billerCategory: string;
  inputParams: InputParam[];
}

interface InputParam {
  paramName: string;
  dataType: string;
  isOptional: boolean;
  minLength: number;
  maxLength: number;
}

const PayBills: React.FC = () => {
  const navigate = useNavigate();

  const [categoryBillers, setCategoryBillers] = useState<{ [key: string]: ApiBiller[] }>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedBillerId, setSelectedBillerId] = useState<string>('');
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [billData, setBillData] = useState<any>(null);
  const [fetchRequest, setFetchRequest] = useState<any>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  const [paymentResponse, setPaymentResponse] = useState<any>(null);
  const [paymentRequest, setPaymentRequest] = useState<any>(null);
  const [showInputModal, setShowInputModal] = useState(false);
  const [selectedBiller, setSelectedBiller] = useState<ApiBiller | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [paymentMode, setPaymentMode] = useState<string>('Cash');
  const [showAddBillerModal, setShowAddBillerModal] = useState(false);
  const [newBillerId, setNewBillerId] = useState('');
  const [showInProgressModal, setShowInProgressModal] = useState(false);
  const [showPaymentConfirmModal, setShowPaymentConfirmModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');

  const allBBPSCategories = [
    'Agent Collection', 'Broadband Postpaid', 'Cable TV', 'Clubs and Associations', 'Credit Card', 
    'DTH', 'eChallan', 'Education Fees', 'Electricity', 'EV Recharge',
    'Fastag', 'Fleet Card Recharge', 'Gas', 'Housing Society', 'Insurance', 'Landline Postpaid', 
    'Loan Repayment', 'LPG Gas', 'Mobile Postpaid', 'Mobile Prepaid', 'Municipal Services', 
    'Municipal Taxes', 'National Pension System', 'NCMC Recharge', 'Prepaid Meter', 
    'Rental', 'Subscription', 'Water'
  ];

  const getCategoryIcon = (category: string) => {
    const lowerCategory = category.toLowerCase();
    if (lowerCategory.includes('electricity')) return <IconBolt size={50} stroke={1.5} />;
    if (lowerCategory.includes('mobile prepaid') || lowerCategory.includes('prepaid')) return <IconDeviceMobile size={50} stroke={1.5} />;
    if (lowerCategory.includes('mobile postpaid') || lowerCategory.includes('postpaid')) return <IconDeviceMobileMessage size={50} stroke={1.5} />;
    if (lowerCategory.includes('dth')) return <IconSatellite size={50} stroke={1.5} />;
    if (lowerCategory.includes('broadband')) return <IconWifi size={50} stroke={1.5} />;
    if (lowerCategory === 'gas') return <img src={gasCylinderIcon} alt="Gas Cylinder" style={{ width: '50px', height: '50px' }} />;
    if (lowerCategory.includes('lpg')) return <IconGasStation size={50} stroke={1.5} />;
    if (lowerCategory.includes('credit')) return <IconCreditCard size={50} stroke={1.5} />;
    if (lowerCategory.includes('loan')) return <IconCash size={50} stroke={1.5} />;
    if (lowerCategory.includes('insurance')) return <IconShieldCheck size={50} stroke={1.5} />;
    if (lowerCategory.includes('fastag') || lowerCategory.includes('fast tag')) return <IconBarrierBlock size={50} stroke={1.5} />;
    if (lowerCategory.includes('ncmc')) return <IconDeviceMobileCharging size={50} stroke={1.5} />;
    if (lowerCategory.includes('agent')) return <IconUserCheck size={50} stroke={1.5} />;
    if (lowerCategory.includes('municipal')) return <IconBuilding size={50} stroke={1.5} />;
    if (lowerCategory.includes('housing')) return <IconBuildingCommunity size={50} stroke={1.5} />;
    if (lowerCategory.includes('echallan') || lowerCategory.includes('challan')) return <IconFileDescription size={50} stroke={1.5} />;
    if (lowerCategory.includes('prepaid meter') || lowerCategory.includes('meter')) return <IconGauge size={50} stroke={1.5} />;
    if (lowerCategory.includes('fleet')) return <IconTicket size={50} stroke={1.5} />;
    if (lowerCategory.includes('pension')) return <IconReportMoney size={50} stroke={1.5} />;
    if (lowerCategory.includes('water')) return <IconDroplet size={50} stroke={1.5} />;
    if (lowerCategory.includes('cable')) return <IconDeviceTv size={50} stroke={1.5} />;
    if (lowerCategory.includes('education')) return <IconSchool size={50} stroke={1.5} />;
    if (lowerCategory.includes('rental')) return <IconHome size={50} stroke={1.5} />;
    if (lowerCategory.includes('subscription')) return <IconReload size={50} stroke={1.5} />;
    if (lowerCategory.includes('donation')) return <IconHeartHandshake size={50} stroke={1.5} />;
    if (lowerCategory.includes('ev recharge') || lowerCategory.includes('ev')) return <IconChargingPile size={50} stroke={1.5} />;
    if (lowerCategory.includes('landline Postpaid')) return <img src={telephoneIcon} alt="Landline" style={{ width: '50px', height: '50px' }} />;
    return <IconBolt size={50} stroke={1.5} />;
  };

  useEffect(() => {
    fetchAllBillers();
  }, []);

  const fetchAllBillers = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await billService.getAllBillers(token);
      if (response.success && response.data) {
        const grouped: { [key: string]: ApiBiller[] } = {};
        response.data.forEach((biller: ApiBiller) => {
          if (!grouped[biller.billerCategory]) {
            grouped[biller.billerCategory] = [];
          }
          grouped[biller.billerCategory].push(biller);
        });
        setCategoryBillers(grouped);
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to fetch billers', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedBillerId('');
    setFormData({});
    setBillData(null);
  };

  const handleBillerClick = (biller: ApiBiller) => {
    setSelectedBillerId(biller.billerId);
    setSelectedBiller(biller);
    
    // Pre-fill from localStorage
    const userEmail = localStorage.getItem('userEmail') || '';
    const userPhone = localStorage.getItem('userPhone') || '';
    
    setFormData({
      customerMobile: userPhone,
      customerEmail: userEmail,
      customerAdhaar: '',
      customerPan: ''
    });
    setBillData(null);
    setShowInputModal(true);
  };

  const handleFetchBill = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if prepaid category
    const prepaidCategories = ['Mobile Prepaid', 'DTH'];
    const isPrepaid = prepaidCategories.includes(selectedBiller?.billerCategory || '');
    
    if (isPrepaid) {
      handlePrepaidPayment();
      return;
    }
    
    setLoading(true);
    setBillData(null);

    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }

      const inputParams: any[] = [];
      
      selectedBiller?.inputParams.forEach(param => {
        if (selectedBillerId === 'BAPL00000GAS01' && param.paramName.toLowerCase().includes('consumer')) {
          return;
        }
        inputParams.push({
          paramName: param.paramName,
          paramValue: formData[param.paramName] || '',
        });
      });

      const request = {
        agentId: 'CC01CC01513515340681',
        agentDeviceInfo: {
          ip: '192.168.2.73',
          initChannel: 'AGT',
          mac: '01-23-45-67-89-ab',
        },
        customerInfo: {
          customerMobile: formData.customerMobile || '',
          customerEmail: formData.customerEmail || '',
          customerAdhaar: formData.customerAdhaar || '',
          customerPan: formData.customerPan || '',
        },
        billerId: selectedBillerId,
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
        setShowInputModal(false);
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to fetch bill', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePrepaidPayment = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }

      const prepaidRequest: any = {
        billerId: selectedBillerId,
        customerMobile: formData.customerMobile,
        amount: formData.amount * 100,
      };

      selectedBiller?.inputParams.forEach(param => {
        const value = formData[param.paramName];
        if (value) {
          const paramLower = param.paramName.toLowerCase();
          if (paramLower.includes('mobile') || paramLower.includes('number')) {
            prepaidRequest.mobileNumber = value;
          } else if (paramLower.includes('location') || paramLower.includes('circle')) {
            prepaidRequest.location = value;
          } else if (paramLower.includes('amount')) {
            prepaidRequest.amount = value * 100;
          }
        }
      });

      const response = await billService.generatePrepaidPaymentRequest(prepaidRequest, token);
      
      if (response.success && response.data) {
        setPaymentRequest(response.data);
        setShowInputModal(false);
        
        const paymentRes = await billService.makePayment(response.data, token);
        setPaymentResponse(paymentRes.data);
        
        if (paymentRes.data.responseCode === '000') {
          setShowSuccessModal(true);
        } else if (paymentRes.data.responseCode === '111' || paymentRes.data.responseCode === '888' || paymentRes.data.responseCode === '900') {
          setShowInProgressModal(true);
        } else {
          setShowFailedModal(true);
        }
      } else {
        setNotification({ message: 'Failed to generate payment request', type: 'error' });
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Payment failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePayNow = async () => {
    setLoading(true);
    
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }

      // Generate payment request
      const paymentReqResponse = await billService.generatePaymentRequest(fetchRequest, billData, paymentMode, token);
      const generatedPaymentRequest = paymentReqResponse.data; // Extract from data field
      setPaymentRequest(generatedPaymentRequest);
      
      console.log('=== Payment Request Body ===');
      console.log(JSON.stringify(generatedPaymentRequest, null, 2));
      
      // Make payment
      const paymentRes = await billService.makePayment(generatedPaymentRequest, token);
      setPaymentResponse(paymentRes.data);
      
      if (paymentRes.data.responseCode === '000') {
        setShowSuccessModal(true);
      } else if (paymentRes.data.responseCode === '111' || paymentRes.data.responseCode === '888') {
        setShowInProgressModal(true);
      } else {
        setShowFailedModal(true);
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Payment failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!paymentResponse || !paymentRequest) return;
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          .header { display: flex; justify-content: space-between; margin-bottom: 30px; align-items: flex-start; }
          .company-details { font-size: 12px; line-height: 1.6; }
          .logo { width: 120px; height: auto; }
          .title { text-align: center; font-size: 24px; font-weight: bold; margin: 30px 0; }
          .receipt-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .customer-info { margin-bottom: 30px; font-size: 14px; line-height: 1.8; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
          th { background: #d3d3d3; padding: 12px; text-align: left; border: 1px solid #999; color: #333; }
          td { padding: 12px; border: 1px solid #999; }
          .footer { text-align: center; margin-top: 50px; font-size: 12px; color: #666; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-details">
            <strong>ASSETRIVER FINANCIAL SERVICES PRIVATE LIMITED</strong><br/>
            H.no: 1-3-321/5<br/>
            Near Mahatma Jyotiba Phule Residential School<br/>
            RTC Colony, Bodhan<br/>
            TELANGANA 503185<br/>
            Mobile: 8897198824<br/>
            Phone: 07568319754<br/>
            Email: assetriver9@gmail.com
          </div>
          <img src="${bAssuredLogo}" class="logo" alt="Logo" />
        </div>
        <div class="title">Payment Receipt</div>
        <div class="receipt-details">
          <div>
            <strong>Date:</strong> ${paymentResponse.txnDate || new Date().toLocaleDateString('en-IN')}<br/>
            <strong>Receipt No:</strong> #${paymentResponse.requestId}
          </div>
          <div>
            <strong>Payment Mode:</strong> Cash<br/>
            <strong>Payment Status:</strong> <span style="color: green;">Paid</span>
          </div>
        </div>
        <div class="customer-info">
          <strong>Customer Name:</strong> ${paymentRequest.billerResponse?.customerName || 'N/A'}<br/>
          <strong>Mobile No:</strong> ${paymentRequest.customerInfo?.customerMobile}<br/>
          <strong>Biller ID:</strong> ${selectedBiller?.billerId || 'N/A'}<br/>
          <strong>Biller Name:</strong> ${selectedBiller?.billerName || 'N/A'}<br/>
          <strong>Bill Number:</strong> ${paymentRequest.billerResponse?.billNumber || 'N/A'}<br/>
          <strong>Bill Period:</strong> ${paymentRequest.billerResponse?.billPeriod || 'N/A'}<br/>
          <strong>Due Date:</strong> ${paymentRequest.billerResponse?.dueDate || 'N/A'}
        </div>
        <table>
          <tr>
            <th>Description</th>
            <th>Amount</th>
          </tr>
          <tr>
            <td>Bill Amount</td>
            <td>₹${(parseInt(paymentResponse.respAmount) / 100).toFixed(2)}</td>
          </tr>
          <tr>
            <td>Customer Convenience Fees</td>
            <td>₹0.00</td>
          </tr>
          <tr>
            <td><strong>Total Amount</strong></td>
            <td><strong>₹${(parseInt(paymentResponse.respAmount) / 100).toFixed(2)}</strong></td>
          </tr>
        </table>
        <table>
          <tr>
            <th>Transaction Details</th>
            <th>Value</th>
          </tr>
          <tr>
            <td>B-Connect Transaction ID</td>
            <td>${paymentResponse.txnRefId || 'N/A'}</td>
          </tr>
          <tr>
            <td>Transaction Date & Time</td>
            <td>${paymentResponse.txnDate || new Date().toLocaleDateString('en-IN') + ' ' + new Date().toLocaleTimeString('en-IN')}</td>
          </tr>
          <tr>
            <td>Initiating Channel</td>
            <td>AGT</td>
          </tr>
          <tr>
            <td>Payment Mode</td>
            <td>Cash</td>
          </tr>
          <tr>
            <td>Transaction Status</td>
            <td><span style="color: green;">Success</span></td>
          </tr>
          <tr>
            <td>Approval Number</td>
            <td>${paymentResponse.approvalRefNumber || 'N/A'}</td>
          </tr>
        </table>
        <div class="footer">
          <p>Thank you for your payment!</p>
        </div>
      </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.print();
    };
  };

  const handleCheckStatus = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await billService.checkTransactionStatus(paymentResponse.txnRefId, token);
      if (response.success && response.data) {
        setPaymentResponse(response.data);
        if (response.data.responseCode === '000') {
          setShowInProgressModal(false);
          setShowSuccessModal(true);
        } else if (response.data.responseCode !== '111' && response.data.responseCode !== '888') {
          setShowInProgressModal(false);
          setShowFailedModal(true);
        } else {
          setNotification({ message: 'Payment still in progress', type: 'info' });
        }
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to check status', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleMakeAnotherPayment = () => {
    setShowInProgressModal(false);
    setShowFailedModal(false);
    setPaymentResponse(null);
    setPaymentRequest(null);
    setBillData(null);
    setFetchRequest(null);
    setFormData({});
    setSelectedBillerId('');
    setSelectedBiller(null);
  };

  const handleRetryPayment = () => {
    setShowFailedModal(false);
    setShowPaymentConfirmModal(true);
  };

  const handleAddBiller = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await billService.addBiller(newBillerId, token);
      if (response.success) {
        setNotification({ message: 'Biller added successfully!', type: 'success' });
        setShowAddBillerModal(false);
        setNewBillerId('');
        await fetchAllBillers();
      } else {
        setNotification({ message: response.data?.errorInfo?.error[0]?.errorMessage || 'Failed to add biller', type: 'error' });
      }
    } catch (error: any) {
      setNotification({ message: error.message || 'Failed to add biller', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paybills">
      <Sidebar active="paybills" />
      {loading && <Loader />}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="paybills-content">
        <div className="paybills-header">
          <h1>Pay By Category</h1>
          <img src={bharatConnectLogo} alt="Bharat Connect" className="bharat-connect-header-logo" />
        </div>
        
        {!selectedCategory && (
          <div className="category-grid">
            {allBBPSCategories.map((category, index) => (
              <div
                key={index}
                className="category-card"
                onClick={() => handleCategoryChange(category)}
              >
                <div className="category-card-icon">{getCategoryIcon(category)}</div>
                <h4>{category}</h4>
              </div>
            ))}
          </div>
        )}
        
        {selectedCategory && (
          <div className="billers-section">
            <div className="section-header">
              <h2>{selectedCategory}</h2>
              <div>
                <button className="btn-add-biller" onClick={() => setShowAddBillerModal(true)}>+ Add Biller</button>
                <button className="btn-back-category" onClick={() => setSelectedCategory('')}>← Back to Categories</button>
              </div>
            </div>
            <div className="tabs-container">
              <div className="tabs-header">
                <button 
                  className={`tab-button ${!billData ? 'active' : ''}`}
                  onClick={() => setBillData(null)}
                >
                  Select Biller
                </button>
                {billData && (
                  <button className="tab-button active">
                    Bill Details
                  </button>
                )}
              </div>
              
              <div className="tab-content">
                {!billData ? (
                  categoryBillers[selectedCategory]?.length > 0 ? (
                    <div className="billers-grid">
                      {categoryBillers[selectedCategory]?.map((biller) => (
                        <div
                          key={biller.billerId}
                          className="biller-card"
                          onClick={() => handleBillerClick(biller)}
                        >
                          <div className="biller-icon">{getCategoryIcon(selectedCategory)}</div>
                          <h4>{biller.billerName}</h4>
                          <p className="biller-id">{biller.billerId}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-billers">
                      <p>No billers available for this category</p>
                    </div>
                  )
                ) : (
                  <BillDetails
                    billData={billData}
                    fetchRequest={fetchRequest}
                    selectedBiller={selectedBiller}
                    paymentMode={paymentMode}
                    onPaymentModeChange={setPaymentMode}
                    onBackToEdit={() => {
                      setBillData(null);
                      setShowInputModal(true);
                    }}
                    onPayBill={() => {
                      setShowPaymentConfirmModal(true);
                    }}
                    loading={loading}
                  />
                )}
              </div>
            </div>
          </div>
        )}

          <Modal isOpen={showInputModal} onClose={() => {
            setShowInputModal(false);
            setSelectedBillerId('');
            setSelectedBiller(null);
          }}>
            <div className="bill-modal">
              <h3>Enter Cutomer Details </h3>
              <form onSubmit={handleFetchBill}>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={formData.customerMobile || ''}
                    onChange={(e) => setFormData({ ...formData, customerMobile: e.target.value })}
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={formData.customerEmail || ''}
                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Aadhaar Number *</label>
                  <input
                    type="text"
                    placeholder="Enter 12-digit Aadhaar"
                    value={formData.customerAdhaar || ''}
                    onChange={(e) => setFormData({ ...formData, customerAdhaar: e.target.value })}
                    pattern="[0-9]{12}"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>PAN Number *</label>
                  <input
                    type="text"
                    placeholder="Enter PAN (e.g., AAAPZ1234C)"
                    value={formData.customerPan || ''}
                    onChange={(e) => setFormData({ ...formData, customerPan: e.target.value.toUpperCase() })}
                    pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                    required
                  />
                </div>
                {selectedBiller?.inputParams.map((param, index) => (
                  <div key={index} className="form-group">
                    <label>
                      {param.paramName} {!param.isOptional && '*'}
                    </label>
                    <input
                      type={param.dataType === 'NUMERIC' ? 'tel' : 'text'}
                      placeholder={`Enter ${param.paramName.toLowerCase()}`}
                      value={formData[param.paramName] || ''}
                      onChange={(e) => setFormData({ ...formData, [param.paramName]: e.target.value })}
                      required={!param.isOptional}
                      minLength={param.minLength}
                      maxLength={param.maxLength}
                    />
                  </div>
                ))}
                {['Mobile Prepaid', 'DTH'].includes(selectedBiller?.billerCategory || '') && (
                  <div className="form-group">
                    <label>Amount *</label>
                    <input
                      type="number"
                      placeholder="Enter amount"
                      value={formData.amount || ''}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                      min="1"
                    />
                  </div>
                )}
                <button type="submit" className="btn-fetch" disabled={loading}>
                  {loading ? (['Mobile Prepaid', 'DTH'].includes(selectedBiller?.billerCategory || '') ? 'Processing...' : 'Fetching...') : (['Mobile Prepaid', 'DTH'].includes(selectedBiller?.billerCategory || '') ? 'Pay Now' : 'Fetch Bill')}
                </button>
              </form>
            </div>
          </Modal>


              <Modal isOpen={showPaymentConfirmModal} onClose={() => setShowPaymentConfirmModal(false)}>
                <div className="payment-confirm-modal">
                  <button className="modal-close" onClick={() => setShowPaymentConfirmModal(false)}>×</button>
                  <h3 className="confirm-title">Payable Amount</h3>
                  <div className="confirm-amount">₹{billData ? (parseInt(billData.billerResponse.billAmount) / 100).toLocaleString('en-IN') : '0'}</div>
                  <p className="confirm-note">You're about to pay this bill.</p>
                  <div className="payment-methods">
                    <label className="payment-method-option">
                      <input type="radio" name="paymentMethod" value="Wallet" checked={selectedPaymentMethod === 'Wallet'} onChange={(e) => setSelectedPaymentMethod(e.target.value)} />
                      <span>💳 Wallet</span>
                    </label>
                    <label className="payment-method-option">
                      <input type="radio" name="paymentMethod" value="Cashfree" checked={selectedPaymentMethod === 'Cashfree'} onChange={(e) => setSelectedPaymentMethod(e.target.value)} />
                      <span>💰 Cashfree</span>
                    </label>
                  </div>
                  <button className="btn-pay-confirm" disabled={!selectedPaymentMethod} onClick={handlePayNow}>{loading ? 'Processing...' : 'Pay Bill'}</button>
                </div>
              </Modal>

          <Modal isOpen={showAddBillerModal} onClose={() => {
            setShowAddBillerModal(false);
            setNewBillerId('');
          }}>
            <div className="bill-modal">
              <h3>Add New Biller</h3>
              <form onSubmit={handleAddBiller}>
                <div className="form-group">
                  <label>Biller ID *</label>
                  <input
                    type="text"
                    placeholder="Enter Biller ID (e.g., OTME00005XXZ43)"
                    value={newBillerId}
                    onChange={(e) => setNewBillerId(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn-fetch" disabled={loading}>
                  {loading ? 'Adding...' : 'Add Biller'}
                </button>
              </form>
            </div>
          </Modal>
      </div>

      {showInProgressModal && paymentResponse && paymentRequest && (
        <PaymentInProgress
          billerCategory={selectedBiller?.billerCategory || 'Bill'}
          customerName={paymentRequest.billerResponse?.customerName || 'N/A'}
          customerMobile={paymentRequest.customerInfo?.customerMobile || ''}
          amount={parseInt(paymentResponse.respAmount)}
          txnRefId={paymentResponse.txnRefId}
          requestId={paymentResponse.requestId}
          onCheckStatus={handleCheckStatus}
          onBackToHome={handleMakeAnotherPayment}
        />
      )}

      {showSuccessModal && paymentResponse && paymentRequest && (
        <PaymentSuccess
          billerCategory={selectedBiller?.billerCategory || 'Bill'}
          customerName={paymentRequest.billerResponse?.customerName || 'N/A'}
          customerMobile={paymentRequest.customerInfo?.customerMobile || ''}
          customerEmail={paymentRequest.customerInfo?.customerEmail || ''}
          amount={parseInt(paymentResponse.respAmount)}
          txnRefId={paymentResponse.txnRefId}
          requestId={paymentResponse.requestId}
          paymentDate={new Date().toLocaleDateString('en-IN')}
          onDownloadReceipt={handleDownloadReceipt}
          onMakeAnotherPayment={handleMakeAnotherPayment}
        />
      )}

      {showFailedModal && paymentResponse && paymentRequest && (
        <PaymentFailed
          customerName={paymentRequest.billerResponse?.customerName || 'N/A'}
          customerMobile={paymentRequest.customerInfo?.customerMobile || ''}
          customerEmail={paymentRequest.customerInfo?.customerEmail || ''}
          amount={parseInt(paymentResponse.respAmount || paymentRequest.amountInfo?.amount || '0')}
          responseCode={paymentResponse.responseCode}
          responseReason={paymentResponse.responseReason}
          txnRefId={paymentResponse.txnRefId}
          requestId={paymentResponse.requestId}
          paymentDate={new Date().toLocaleDateString('en-IN')}
          onRetryPayment={handleRetryPayment}
          onBackToHome={handleMakeAnotherPayment}
        />
      )}
    </div>
  );
};

export default PayBills;
