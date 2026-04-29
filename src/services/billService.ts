const API_BASE_URL = '/api/v1';

export interface BillFetchRequest {
  agentId: string;
  agentDeviceInfo: {
    ip: string;
    initChannel: string;
    mac: string;
  };
  customerInfo: {
    customerMobile: string;
    customerEmail: string;
    customerAdhaar: string;
    customerPan: string;
  };
  billerId: string;
  inputParams: {
    input: Array<{
      paramName: string;
      paramValue: string;
    }>;
  };
}

export interface BillFetchResponse {
  success: boolean;
  message: string;
  data: {
    responseCode: string;
    requestId: string;
    billerResponse?: any;
    errorInfo?: {
      error: Array<{
        errorCode: string;
        errorMessage: string;
      }>;
    };
  };
}

export const billService = {
  getAllBillers: async (token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/biller-info/all`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch billers');
    }

    return response.json();
  },

  fetchBill: async (data: BillFetchRequest, token: string): Promise<BillFetchResponse> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/bill-fetch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Bill fetch failed');
    }

    return response.json();
  },

  generatePaymentRequest: async (fetchRequest: any, fetchResponse: any, paymentMode: string, token: string): Promise<any> => {
    const response = await fetch('/api/v2/billavenue/generate-payment-request', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        billFetchRequest: fetchRequest,
        billFetchResponse: fetchResponse,
        paymentMode
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Payment request generation failed');
    }

    return response.json();
  },

  makePayment: async (paymentData: any, token: string): Promise<any> => {
    const response = await fetch('/api/v2/billavenue/bill-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Payment failed');
    }

    return response.json();
  },

  getCategoryTransactions: async (category: string, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/transactions/category/${encodeURIComponent(category)}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch transactions');
    }

    return response.json();
  },

  getAllTransactions: async (token: string): Promise<any> => {
    const response = await fetch('/api/v2/billavenue/transactions', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch transactions');
    }

    return response.json();
  },

  addBiller: async (billerId: string, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/biller-info/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ billerId }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add biller');
    }

    return response.json();
  },

  generatePrepaidPaymentRequest: async (data: any, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/prepaid/payment-request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to generate prepaid payment request');
    }

    return response.json();
  },

  checkTransactionStatus: async (txnRefId: string, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/transaction-status/TRANS_REF_ID/${txnRefId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to check transaction status');
    }

    return response.json();
  },

  checkTransactionStatusByType: async (endpoint: string, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/transaction-status/${endpoint}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch transaction');
    }

    return response.json();
  },

  getTransactionsByMobile: async (mobileNumber: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/mobile/transactions/${mobileNumber}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch transactions');
    }

    return response.json();
  },

  sendOtp: async (mobileNumber: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/mobile/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mobileNumber }),
    });

    if (!response.ok) {
      throw new Error('Failed to send OTP');
    }

    return response.json();
  },

  verifyOtp: async (mobileNumber: string, otp: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/mobile/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mobileNumber, otp }),
    });

    if (!response.ok) {
      throw new Error('Failed to verify OTP');
    }

    return response.json();
  },
};
