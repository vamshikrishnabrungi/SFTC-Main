import axios from 'axios';
import Constants from 'expo-constants';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const updateProfile = async (data: any) => {
  const response = await api.put('/auth/profile', data);
  return response.data;
};

export const requestOtp = async (email: string) => {
  const response = await api.post('/auth/request-otp', { email });
  return response.data;
};

export const verifyOtp = async (email: string, code: string) => {
  const response = await api.post('/auth/verify-otp', { email, code });
  return response.data;
};

export default api;
