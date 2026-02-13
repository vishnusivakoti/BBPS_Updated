import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { removeToken, getToken } from '../services/authService';
import axios from 'axios';
import bLogo from '../assets/B mnemonic_PNG.png';
import logo from '../assets/logo.png';
import './Dashboard.css';

interface Transaction {
  id: number;
  billerId: string;
  billerName: string;
  transactionRefId: string;
  amount: string;
  status: string;
  transactionDate: string;
  paymentMode: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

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
      setTransactions(response.data.data.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="dashboard-nav">
        <div className="nav-container">
          <div className="nav-left">
            <img src={logo} alt="IND1APE" style={{ width: '35px', height: '35px', marginRight: '8px' }} />
            <h2>IND1APE</h2>
          </div>
          <div className="nav-center">
            <div className="nav-item" onClick={() => navigate('/paybills')}>
              <img src={bLogo} alt="Pay Bills" className="nav-b-logo" />
              <span>Pay Bills</span>
            </div>
            <div className="nav-item" onClick={() => navigate('/transactions')}>
              <span>Transactions</span>
            </div>
            <div className="nav-item" onClick={() => navigate('/complaints')}>
              <span>Complaints</span>
            </div>
          </div>
          <div className="nav-right">
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome to Your Dashboard</h1>
          <p>Manage all your bill payments in one place</p>
        </div>

        <div className="bbps-services">
          <h2>BBPS Services</h2>
          <div className="services-scroll">
            <div className="services-track">
              <div className="service-item">💡 Electricity</div>
              <div className="service-item">📱 Mobile Postpaid</div>
              <div className="service-item">📱 Mobile Prepaid</div>
              <div className="service-item">📺 DTH</div>
              <div className="service-item">🌐 Broadband</div>
              <div className="service-item">🔥 LPG Gas</div>
              <div className="service-item">💳 Credit Card</div>
              <div className="service-item">💰 Loan Repayment</div>
              <div className="service-item">🚗 Fastag</div>
              <div className="service-item">🏥 Insurance</div>
              <div className="service-item">📞 Landline</div>
              <div className="service-item">📡 Cable TV</div>
              <div className="service-item">💧 Water</div>
              <div className="service-item">🏛️ Municipal Taxes</div>
              <div className="service-item">🎓 Education Fees</div>
              <div className="service-item">🏠 Housing Society</div>
              <div className="service-item">🚨 eChallan</div>
              <div className="service-item">⚡ Prepaid Meter</div>
              <div className="service-item">🎫 Subscription</div>
              <div className="service-item">🏢 Rental</div>
              <div className="service-item">🤝 Donation</div>
              <div className="service-item">🔌 EV Recharge</div>
              <div className="service-item">🚛 Fleet Card</div>
              <div className="service-item">🏦 Recurring Deposit</div>
              <div className="service-item">👥 Clubs & Associations</div>
              <div className="service-item">🎯 NCMC Recharge</div>
              <div className="service-item">💼 National Pension</div>
              <div className="service-item">🏪 Agent Collection</div>
              {/* Duplicate for seamless loop */}
              <div className="service-item">💡 Electricity</div>
              <div className="service-item">📱 Mobile Postpaid</div>
              <div className="service-item">📱 Mobile Prepaid</div>
              <div className="service-item">📺 DTH</div>
              <div className="service-item">🌐 Broadband</div>
              <div className="service-item">🔥 LPG Gas</div>
              <div className="service-item">💳 Credit Card</div>
              <div className="service-item">💰 Loan Repayment</div>
              <div className="service-item">🚗 Fastag</div>
              <div className="service-item">🏥 Insurance</div>
              <div className="service-item">📞 Landline</div>
              <div className="service-item">📡 Cable TV</div>
              <div className="service-item">💧 Water</div>
              <div className="service-item">🏛️ Municipal Taxes</div>
              <div className="service-item">🎓 Education Fees</div>
              <div className="service-item">🏠 Housing Society</div>
              <div className="service-item">🚨 eChallan</div>
              <div className="service-item">⚡ Prepaid Meter</div>
              <div className="service-item">🎫 Subscription</div>
              <div className="service-item">🏢 Rental</div>
              <div className="service-item">🤝 Donation</div>
              <div className="service-item">🔌 EV Recharge</div>
              <div className="service-item">🚛 Fleet Card</div>
              <div className="service-item">🏦 Recurring Deposit</div>
              <div className="service-item">👥 Clubs & Associations</div>
              <div className="service-item">🎯 NCMC Recharge</div>
              <div className="service-item">💼 National Pension</div>
              <div className="service-item">🏪 Agent Collection</div>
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
                      <tr key={txn.id}>
                        <td>{new Date(txn.transactionDate).toLocaleDateString()}</td>
                        <td>{txn.billerName}</td>
                        <td>{txn.transactionRefId}</td>
                        <td>₹{(parseInt(txn.amount) / 100).toFixed(2)}</td>
                        <td><span className={`status ${txn.status.toLowerCase()}`}>{txn.status}</span></td>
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
