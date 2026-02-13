import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { removeToken, getToken } from '../services/authService';
import axios from 'axios';
import bLogo from '../assets/B mnemonic_PNG.png';
import logo from '../assets/logo.png';
import './Transactions.css';

interface Transaction {
  id: number;
  billerId: string;
  billerName: string;
  transactionRefId: string;
  requestId: string;
  amount: string;
  status: string;
  transactionDate: string;
  paymentMode: string;
  consumerNumber: string;
  customerMobile: string;
}

const Transactions: React.FC = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState<'all' | 'txnRef' | 'requestId'>('all');
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = getToken();
      const response = await axios.get('http://51.21.113.211:8080/api/v1/transactions/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data.data);
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchValue.trim()) {
      fetchTransactions();
      return;
    }

    setLoading(true);
    try {
      const token = getToken();
      let url = 'http://51.21.113.211:8080/api/v1/transactions/history';
      
      if (searchType === 'txnRef') {
        url = `http://51.21.113.211:8080/api/v1/transactions/search/txn-ref/${searchValue}`;
      } else if (searchType === 'requestId') {
        url = `http://51.21.113.211:8080/api/v1/transactions/search/request-id/${searchValue}`;
      }

      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data.data);
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="transactions-page">
      <nav className="dashboard-nav">
        <div className="nav-container">
          <div className="nav-left">
            <img src={logo} alt="IND1APE" style={{ width: '35px', height: '35px', marginRight: '8px' }} />
            <h2 onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>IND1APE</h2>
          </div>
          <div className="nav-center">
            <div className="nav-item" onClick={() => navigate('/paybills')}>
              <img src={bLogo} alt="Pay Bills" className="nav-b-logo" />
              <span>Pay Bills</span>
            </div>
            <div className="nav-item active">
              <span>Transactions</span>
            </div>
          </div>
          <div className="nav-right">
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="transactions-content">
        <h1>Transaction History</h1>

        <div className="search-section">
          <div className="search-filters">
            <select value={searchType} onChange={(e) => setSearchType(e.target.value as any)}>
              <option value="all">All Transactions</option>
              <option value="txnRef">Transaction Ref ID</option>
              <option value="requestId">Request ID</option>
            </select>
            
            {searchType !== 'all' && (
              <input
                type="text"
                placeholder={`Enter ${searchType === 'txnRef' ? 'Transaction Ref ID' : 'Request ID'}`}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            )}
            
            <button className="btn-search" onClick={handleSearch}>
              {searchType === 'all' ? 'Refresh' : 'Search'}
            </button>
          </div>
        </div>

        <div className="transactions-table-container">
          {loading ? (
            <p className="loading">Loading...</p>
          ) : transactions.length > 0 ? (
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Biller</th>
                  <th>Consumer Number</th>
                  <th>Transaction Ref ID</th>
                  <th>Request ID</th>
                  <th>Amount</th>
                  <th>Payment Mode</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>{new Date(txn.transactionDate).toLocaleString()}</td>
                    <td>
                      <div className="biller-info">
                        <strong>{txn.billerName}</strong>
                        <small>{txn.billerId}</small>
                      </div>
                    </td>
                    <td>{txn.consumerNumber}</td>
                    <td><code>{txn.transactionRefId}</code></td>
                    <td><code>{txn.requestId}</code></td>
                    <td className="amount">₹{(parseInt(txn.amount) / 100).toFixed(2)}</td>
                    <td>{txn.paymentMode}</td>
                    <td>
                      <span className={`status ${txn.status.toLowerCase()}`}>
                        {txn.status}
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
