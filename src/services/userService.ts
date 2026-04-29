const API_BASE_URL = '/api/v1';

export interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  role: string;
  encryptedAadhaar: string;
  encryptedPan: string;
}

export interface UpdateUserRequest {
  aadhaar: string;
  pan: string;
}

export const userService = {
  getUser: async (userId: number, token: string): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch user');
    const result = await response.json();
    return result.data;
  },

  updateUser: async (userId: number, data: UpdateUserRequest, token: string): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update user');
    const result = await response.json();
    return result.data;
  }
};
