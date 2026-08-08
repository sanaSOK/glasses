import { apiRequest } from './client';
import type { User } from '../types/auth';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export const authApi = {
  login(payload: LoginPayload): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/login', {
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
    return apiRequest<User[]>('/auth/users');
  },
};
