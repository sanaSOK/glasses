export type UserRole = 'super-admin' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  store: 'A' | 'B' | 'ALL';
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}
