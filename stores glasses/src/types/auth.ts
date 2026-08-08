export type UserRole = 'super-admin' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  store: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}
