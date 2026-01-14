import api from './api';
import Cookies from 'js-cookie';

export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  created_at: string;
  is_active: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface SignupData {
  email: string;
  username: string;
  password: string;
  full_name?: string;
}

export const authService = {
  async login(credentials: LoginCredentials) {
    const formData = new FormData();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);
    
    const response = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    
    const { access_token } = response.data;
    Cookies.set('token', access_token, { expires: 1 }); // 1 day
    return response.data;
  },

  async signup(data: SignupData) {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  logout() {
    Cookies.remove('token');
    window.location.href = '/login';
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/users/me');
    return response.data;
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await api.put('/users/me', data);
    return response.data;
  },

  isAuthenticated(): boolean {
    return !!Cookies.get('token');
  },
};
