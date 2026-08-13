import { apiRequest } from './client';
import type { User } from '../types/auth';

export interface LoginPayload {
  usernameOrPhone?: string;
  email?: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface RegisterPayload {
  usernameOrPhone: string;
  password: string;
  storeName: string;
  address: string;
  email?: string;
  role?: 'super-admin' | 'admin';
  store?: string;
}

export const authApi = {
  login(payload: LoginPayload): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  register(payload: RegisterPayload): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  loginAdmin(payload: LoginPayload): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  loginSuperAdmin(payload: LoginPayload): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/super-admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getUsers(): Promise<User[]> {
    return apiRequest<User[]>('/auth/admins');
  },

  getAdmins(): Promise<User[]> {
    return apiRequest<User[]>('/auth/admins');
  },
};
