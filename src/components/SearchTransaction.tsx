import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken } from '../services/authService';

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
}

const SearchTransaction: React.FC = () => {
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
      if (!token) {
        setTransactions([]);
        return;
      }
      const response = await axios.get('http://51.21.113.211:8080/api/v1/transactions/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch transactions', error);
      setTransactions([]);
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
      if (!token) {
        setTransactions([]);
        return;
      }
      let url = 'http://51.21.113.211:8080/api/v1/transactions/history';
      
      if (searchType === 'txnRef') {
        url = `http://51.21.113.211:8080/api/v1/transactions/search/txn-ref/${searchValue}`;
      } else if (searchType === 'requestId') {
        url = `http://51.21.113.211:8080/api/v1/transactions/search/request-id/${searchValue}`;
      }

      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data.data || []);
    } catch (error) {
      console.error('Search failed', error);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '20px', color: '#004c8c' }}>Search Transaction</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <select 
            value={searchType} 
            onChange={(e) => setSearchType(e.target.value as any)}
            style={{
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px',
              minWidth: '180px'
            }}
          >
            <option value="all">All Transactions</option>
            <option value="txnRef">Transaction Ref ID</option>
            <option value="requestId">Request ID</option>
          </select>
          
          {searchType !== 'all' && (
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={`Enter ${searchType === 'txnRef' ? 'Transaction Ref ID' : 'Request ID'}`}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              style={{
                flex: 1,
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '16px'
              }}
            />
          )}
          
          <button
            onClick={handleSearch}
            disabled={loading}
            style={{
              padding: '12px 30px',
              backgroundColor: loading ? '#ccc' : '#004c8c',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Searching...' : searchType === 'all' ? 'Refresh' : 'Search'}
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>Loading...</div>
      ) : transactions.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Date & Time</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Biller</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Consumer Number</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Transaction Ref ID</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Request ID</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Amount</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Payment Mode</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                  <td style={{ padding: '12px' }}>{new Date(txn.transactionDate).toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>
                    <div>
                      <strong>{txn.billerName}</strong><br />
                      <small style={{ color: '#666' }}>{txn.billerId}</small>
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>{txn.consumerNumber}</td>
                  <td style={{ padding: '12px' }}><code>{txn.transactionRefId}</code></td>
                  <td style={{ padding: '12px' }}><code>{txn.requestId}</code></td>
                  <td style={{ padding: '12px' }}>₹{(parseInt(txn.amount) / 100).toFixed(2)}</td>
                  <td style={{ padding: '12px' }}>{txn.paymentMode}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      backgroundColor: txn.status === 'SUCCESS' ? '#28a745' : '#dc3545',
                      color: 'white',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>No transactions found</div>
      )}
    </div>
  );
};

export default SearchTransaction;
