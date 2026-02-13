const API_BASE_URL = 'http://51.21.113.211:8080/api/v1';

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
    const response = await fetch(`${API_BASE_URL}/billavenue/generate-payment-request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        fetchRequest,
        fetchResponse,
        paymentMode,
        billerAdhoc: 'false'
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Payment request generation failed');
    }

    return response.json();
  },

  makePayment: async (paymentData: any, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/billavenue/bill-payment`, {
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
};
