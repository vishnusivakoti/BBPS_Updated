import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../services/authService';
import { billService } from '../services/billService';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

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

interface Analytics {
  totalTransactions: number;
  successfulTransactions: number;
  failedTransactions: number;
  inProgressTransactions: number;
  totalSuccessAmount: number;
  totalFailedAmount: number;
  mostTransactionedService: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [analytics, setAnalytics] = useState<Analytics>({
    totalTransactions: 0,
    successfulTransactions: 0,
    failedTransactions: 0,
    inProgressTransactions: 0,
    totalSuccessAmount: 0,
    totalFailedAmount: 0,
    mostTransactionedService: 'N/A'
  });

  useEffect(() => {
    fetchTransactions();
    const email = localStorage.getItem('userEmail') || '';
    setUserEmail(email);
  }, []);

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
        setTransactions(sorted.slice(0, 5));
        calculateAnalytics(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAnalytics = (allTransactions: Transaction[]) => {
    const successful = allTransactions.filter(t => t.responseCode === '000');
    const failed = allTransactions.filter(t => t.responseCode !== '000' && t.responseCode !== '111' && t.responseCode !== '888');
    const inProgress = allTransactions.filter(t => t.responseCode === '111' || t.responseCode === '888');
    
    const successAmount = successful.reduce((sum, t) => sum + parseInt(t.respAmount), 0);
    const failedAmount = failed.reduce((sum, t) => sum + parseInt(t.respAmount || '0'), 0);
    
    const serviceCount: { [key: string]: number } = {};
    allTransactions.forEach(t => {
      serviceCount[t.billerName] = (serviceCount[t.billerName] || 0) + 1;
    });
    const mostService = Object.keys(serviceCount).reduce((a, b) => serviceCount[a] > serviceCount[b] ? a : b, 'N/A');
    
    setAnalytics({
      totalTransactions: allTransactions.length,
      successfulTransactions: successful.length,
      failedTransactions: failed.length,
      inProgressTransactions: inProgress.length,
      totalSuccessAmount: successAmount,
      totalFailedAmount: failedAmount,
      mostTransactionedService: mostService
    });
  };

  const formatDate = (dateArray: number[]) => {
    const [year, month, day, hour, minute, second] = dateArray;
    return new Date(year, month - 1, day, hour, minute, second).toLocaleString('en-IN');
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

  return (
    <div className="dashboard">
      <Sidebar active="dashboard" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <div className="user-info">
            <div className="user-avatar">👤</div>
            <div className="user-details">
              <span className="user-role">Retailer</span>
              <span className="user-email">{userEmail}</span>
            </div>
          </div>
        </div>

        <div className="transaction-analytics">
          <h2>Transaction Analysis</h2>
          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="analytics-icon">📊</div>
              <div className="analytics-value">{analytics.totalTransactions}</div>
              <div className="analytics-label">Total Transactions</div>
            </div>
            <div className="analytics-card success">
              <div className="analytics-icon">✅</div>
              <div className="analytics-value">{analytics.successfulTransactions}</div>
              <div className="analytics-label">Successful</div>
            </div>
            <div className="analytics-card failed">
              <div className="analytics-icon">❌</div>
              <div className="analytics-value">{analytics.failedTransactions}</div>
              <div className="analytics-label">Failed</div>
            </div>
            <div className="analytics-card pending">
              <div className="analytics-icon">⏳</div>
              <div className="analytics-value">{analytics.inProgressTransactions}</div>
              <div className="analytics-label">In Progress</div>
            </div>
            <div className="analytics-card amount-success">
              <div className="analytics-icon">💰</div>
              <div className="analytics-value">₹{(analytics.totalSuccessAmount / 100).toFixed(2)}</div>
              <div className="analytics-label">Total Success Amount</div>
            </div>
            <div className="analytics-card amount-failed">
              <div className="analytics-icon">💸</div>
              <div className="analytics-value">₹{(analytics.totalFailedAmount / 100).toFixed(2)}</div>
              <div className="analytics-label">Total Failed Amount</div>
            </div>
            <div className="analytics-card service">
              <div className="analytics-icon">🏆</div>
              <div className="analytics-value" style={{ fontSize: '1rem' }}>{analytics.mostTransactionedService}</div>
              <div className="analytics-label">Most Transactioned Service</div>
            </div>
          </div>
        </div>

        <div className="recent-transactions">
          <h2>Recent Transactions</h2>
          <div className="transactions-list">
            {loading ? (
              <p>Loading...</p>
            ) : transactions.length > 0 ? (
              <>
                <table className="transactions-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Biller</th>
                      <th>Transaction ID</th>
                      <th>Amount</th>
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
                        <td>{txn.billerName}</td>
                        <td>{txn.txnRefId || 'N/A'}</td>
                        <td>₹{(parseInt(txn.respAmount) / 100).toFixed(2)}</td>
                        <td><span className={`status ${getStatusClass(txn.responseCode)}`}>{getStatusLabel(txn.responseCode)}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="btn-view-all" onClick={() => navigate('/transactions')}>
                  View All Transactions
                </button>
              </>
            ) : (
              <p className="no-transactions">No transactions yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
