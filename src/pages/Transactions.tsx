import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../services/authService';
import { billService } from '../services/billService';
import Sidebar from '../components/Sidebar';
import bAssuredLogo from '../assets/Bharat Connect Primary Logo_SVG.svg';
import './Transactions.css';

interface Transaction {
  id: number;
  createdAt: number[];
  billerName: string;
  consumerNumber: string;
  txnRefId: string;
  requestId: string;
  respAmount: string;
  paymentMode: string;
  responseCode: string;
  responseReason: string;
}

const Transactions: React.FC = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState<'txnRefId' | 'requestId' | 'mobile'>('txnRefId');
  const [searchValue, setSearchValue] = useState('');
  const [searchResult, setSearchResult] = useState<Transaction | null>(null);
  const [searchError, setSearchError] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [mobileOtp, setMobileOtp] = useState('');
  const [mobileVerified, setMobileVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [mobileTransactions, setMobileTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    
    if (searchType === 'mobile' && !mobileVerified) {
      setSearchError('Please verify mobile number first');
      return;
    }
    
    setLoading(true);
    setSearchError('');
    setSearchResult(null);
    
    try {
      if (searchType === 'mobile') {
        const response = await billService.getTransactionsByMobile(searchValue);
        const mappedTxns = response.map((txn: any) => ({
          id: txn.id,
          createdAt: [txn.createdAt[0], txn.createdAt[1], txn.createdAt[2], txn.createdAt[3] || 0, txn.createdAt[4] || 0, txn.createdAt[5] || 0],
          billerName: txn.billerName || txn.billerId,
          consumerNumber: txn.customerMobile || '',
          txnRefId: txn.txnRefId,
          requestId: txn.requestId,
          respAmount: txn.respAmount,
          paymentMode: txn.paymentMode || 'Cash',
          responseCode: txn.responseCode,
          responseReason: txn.responseReason
        }));
        setMobileTransactions(mappedTxns);
        return;
      }
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      
      const endpoint = searchType === 'txnRefId' 
        ? `TRANS_REF_ID/${searchValue}`
        : `REQUEST_ID/${searchValue}`;
      
      const response = await billService.checkTransactionStatusByType(endpoint, token);
      
      if (response.success && response.data && response.data.txnList && response.data.txnList.length > 0) {
        const txn = response.data.txnList[0];
        // Map API response to Transaction interface
        const mappedTxn: Transaction = {
          id: Date.now(),
          createdAt: parseTxnDate(txn.txnDate),
          billerName: txn.billerId,
          consumerNumber: txn.mobile || '',
          txnRefId: txn.txnReferenceId,
          requestId: searchValue,
          respAmount: txn.amount,
          paymentMode: 'Cash',
          responseCode: txn.txnStatus === 'SUCCESS' ? '000' : txn.txnStatus === 'PENDING' ? '111' : '999',
          responseReason: txn.txnStatus
        };
        setSearchResult(mappedTxn);
      } else {
        setSearchError('Transaction not found');
      }
    } catch (error: any) {
      setSearchError(error.message || 'Failed to fetch transaction');
    } finally {
      setLoading(false);
    }
  };

  const parseTxnDate = (dateStr: string): number[] => {
    try {
      const date = new Date(dateStr);
      return [
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        date.getSeconds()
      ];
    } catch {
      const now = new Date();
      return [now.getFullYear(), now.getMonth() + 1, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds()];
    }
  };

  const sendMobileOtp = async () => {
    if (!searchValue.trim()) return;
    
    try {
      setLoading(true);
      const response = await billService.sendOtp(searchValue);
      if (response.success) {
        setOtpSent(true);
        setSearchError('');
      } else {
        setSearchError(response.message || 'Failed to send OTP');
      }
    } catch (error: any) {
      setSearchError(error.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const verifyMobileOtp = async () => {
    if (!mobileOtp.trim()) return;
    
    try {
      setLoading(true);
      const response = await billService.verifyOtp(searchValue, mobileOtp);
      if (response.success) {
        setMobileVerified(true);
        setSearchError('');
      } else {
        setSearchError(response.message || 'Invalid OTP');
      }
    } catch (error: any) {
      setSearchError(error.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchValue('');
    setSearchResult(null);
    setSearchError('');
    setMobileOtp('');
    setMobileVerified(false);
    setOtpSent(false);
    setMobileTransactions([]);
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await billService.getAllTransactions(token);
      if (response.success) {
        const sorted = [...response.data].sort((a, b) => {
          const dateA = new Date(a.createdAt[0], a.createdAt[1] - 1, a.createdAt[2], a.createdAt[3], a.createdAt[4], a.createdAt[5]);
          const dateB = new Date(b.createdAt[0], b.createdAt[1] - 1, b.createdAt[2], b.createdAt[3], b.createdAt[4], b.createdAt[5]);
          return dateB.getTime() - dateA.getTime();
        });
        setAllTransactions(sorted);
        setTransactions(sorted);
      }
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (code: string) => {
    if (code === '000') return 'Success';
    if (code === '111' || code === '888') return 'In Progress';
    return 'Failed';
  };

  const getStatusClass = (code: string) => {
    if (code === '000') return 'success';
    if (code === '111' || code === '888') return 'in-progress';
    return 'failed';
  };

  const isInProgress = (code: string) => code === '111' || code === '888';

  const handleTransactionClick = async (txn: Transaction) => {
    if (!isInProgress(txn.responseCode)) return;
    
    try {
      const token = getToken();
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await billService.checkTransactionStatus(txn.txnRefId, token);
      if (response.success) {
        await fetchTransactions();
      }
    } catch (error) {
      console.error('Failed to check status', error);
    }
  };

  const filterByDateRange = () => {
    if (!fromDate && !toDate) {
      setTransactions(allTransactions);
      return;
    }
    
    const filtered = allTransactions.filter(txn => {
      const txnDate = new Date(txn.createdAt[0], txn.createdAt[1] - 1, txn.createdAt[2]);
      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;
      
      if (from && to) return txnDate >= from && txnDate <= to;
      if (from) return txnDate >= from;
      if (to) return txnDate <= to;
      return true;
    });
    
    setTransactions(filtered);
  };

  const clearDateFilter = () => {
    setFromDate('');
    setToDate('');
    setTransactions(allTransactions);
  };

  const formatDate = (dateArray: number[]) => {
    const [year, month, day, hour, minute, second] = dateArray;
    return new Date(year, month - 1, day, hour, minute, second).toLocaleString('en-IN');
  };

  return (
    <div className="transactions-page">
      <Sidebar active="transactions" />

      <div className="transactions-content">
        <div className="page-header">
          <h1>Transaction History</h1>
          <img src={bAssuredLogo} alt="B Assured" className="page-logo" />
        </div>

        <div className="date-filter-section">
          <div className="date-inputs">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="date-input"
            />
            <span>to</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="date-input"
            />
            <button type="button" onClick={filterByDateRange} className="filter-btn">
              Filter
            </button>
            {(fromDate || toDate) && (
              <button type="button" onClick={clearDateFilter} className="clear-filter-btn">
                Clear Filter
              </button>
            )}
          </div>
        </div>

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <select 
              value={searchType} 
              onChange={(e) => setSearchType(e.target.value as 'txnRefId' | 'requestId' | 'mobile')}
              className="search-select"
            >
              <option value="txnRefId">B-Connect Transaction ID</option>
              <option value="requestId">Request ID</option>
              <option value="mobile">Mobile Number</option>
            </select>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={`Enter ${searchType === 'txnRefId' ? 'B-Connect Transaction ID' : searchType === 'requestId' ? 'Request ID' : 'Mobile Number'}`}
              className="search-input"
            />
            {searchType === 'mobile' && !mobileVerified && (
              <button type="button" onClick={sendMobileOtp} className="search-btn" disabled={loading || !searchValue.trim()}>
                {otpSent ? 'Resend OTP' : 'Send OTP'}
              </button>
            )}
            {searchType === 'mobile' && otpSent && !mobileVerified && (
              <>
                <input
                  type="text"
                  value={mobileOtp}
                  onChange={(e) => setMobileOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="search-input"
                  maxLength={6}
                />
                <button type="button" onClick={verifyMobileOtp} className="search-btn" disabled={loading || !mobileOtp.trim()}>
                  Verify OTP
                </button>
              </>
            )}
            {(searchType !== 'mobile' || mobileVerified) && (
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
              </button>
            )}
            {(searchResult || searchError || mobileTransactions.length > 0) && (
              <button type="button" onClick={clearSearch} className="clear-btn">
                Clear
              </button>
            )}
          </form>
          {searchError && <p className="search-error">{searchError}</p>}
        </div>

        {(searchResult || mobileTransactions.length > 0) && (
          <div className="search-result">
            <h3>Search Result</h3>
            <div className="transactions-table-container">
              <table className="transactions-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Biller</th>
                    <th>B-Connect Transaction ID</th>
                    <th>Request ID</th>
                    <th>Amount</th>
                    <th>Payment Mode</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {searchResult && (
                    <tr className={isInProgress(searchResult.responseCode) ? 'in-progress-row' : ''}>
                      <td>{formatDate(searchResult.createdAt)}</td>
                      <td><strong>{searchResult.billerName}</strong></td>
                      <td><code>{searchResult.txnRefId || 'N/A'}</code></td>
                      <td><code>{searchResult.requestId}</code></td>
                      <td className="amount">₹{(parseInt(searchResult.respAmount) / 100).toFixed(2)}</td>
                      <td>{searchResult.paymentMode}</td>
                      <td>
                        <span className={`status ${getStatusClass(searchResult.responseCode)}`}>
                          {getStatusLabel(searchResult.responseCode)}
                        </span>
                      </td>
                    </tr>
                  )}
                  {mobileTransactions.map((txn) => (
                    <tr key={txn.id} className={isInProgress(txn.responseCode) ? 'in-progress-row' : ''}>
                      <td>{formatDate(txn.createdAt)}</td>
                      <td><strong>{txn.billerName}</strong></td>
                      <td><code>{txn.txnRefId || 'N/A'}</code></td>
                      <td><code>{txn.requestId}</code></td>
                      <td className="amount">₹{(parseInt(txn.respAmount) / 100).toFixed(2)}</td>
                      <td>{txn.paymentMode}</td>
                      <td>
                        <span className={`status ${getStatusClass(txn.responseCode)}`}>
                          {getStatusLabel(txn.responseCode)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <h2 style={{ marginTop: '30px' }}>All Transactions</h2>
        
        <div className="transactions-table-container">
          {loading ? (
            <p className="loading">Loading...</p>
          ) : transactions.length > 0 ? (
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Biller</th>
                  <th>B-Connect Transaction ID</th>
                  <th>Request ID</th>
                  <th>Amount</th>
                  <th>Payment Mode</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr 
                    key={txn.id}
                    className={isInProgress(txn.responseCode) ? 'in-progress-row' : ''}
                    onClick={() => handleTransactionClick(txn)}
                    style={{ cursor: isInProgress(txn.responseCode) ? 'pointer' : 'default' }}
                  >
                    <td>{formatDate(txn.createdAt)}</td>
                    <td>
                      <div className="biller-info">
                        <strong>{txn.billerName}</strong>
                      </div>
                    </td>
                    <td><code>{txn.txnRefId || 'N/A'}</code></td>
                    <td><code>{txn.requestId}</code></td>
                    <td className="amount">₹{(parseInt(txn.respAmount) / 100).toFixed(2)}</td>
                    <td>{txn.paymentMode}</td>
                    <td>
                      <span className={`status ${getStatusClass(txn.responseCode)}`}>
                        {getStatusLabel(txn.responseCode)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-data">No transactions found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
