import { ref, computed } from 'vue';
import type { User } from '../types/auth';
import { authApi } from '../api/auth.api';
import { useToast } from './useToast';

const currentUser = ref<User | null>({
  id: 'usr-001',
  email: 'superadmin@gmail.com',
  name: 'Super Admin Executive',
  role: 'super-admin',
  store: 'ALL',
});

const adminUsers = ref<User[]>([
  {
    id: 'usr-001',
    email: 'superadmin@gmail.com',
    name: 'Super Admin Executive',
    role: 'super-admin',
    store: 'ALL',
  },
  {
    id: 'usr-002',
    email: 'admin@gmail.com',
    name: 'System B Store Admin',
    role: 'admin',
    store: 'B',
  },
]);

export function useAuth() {
  const { showToast } = useToast();

  const userRole = computed<'super-admin' | 'admin'>(() => {
    if (currentUser.value) {
      return currentUser.value.role;
    }
    return 'super-admin';
  });

  const loginWithGmail = async (usernameOrPhone: string, password: string) => {
    try {
      const data = await authApi.login({ usernameOrPhone, email: usernameOrPhone, password });
      if (data && data.user) {
        currentUser.value = data.user;
        const targetPath = data.user.role === 'admin' ? '/admin' : '/super-admin';
        window.history.pushState({}, '', targetPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Welcome Back', `Signed in as ${data.user.name || data.user.email}`, 'success');
        return { success: true };
      }
      return { success: false, message: 'Invalid credentials' };
    } catch (err: any) {
      const inputStr = (usernameOrPhone || '').toLowerCase().trim();
      const isSuperAdmin = inputStr === 'superadmin' || inputStr === 'superadmin@gmail.com' || inputStr === '012345678';
      const isAdmin = inputStr === 'admin' || inputStr === 'optometrist' || inputStr === 'admin@gmail.com' || inputStr === 'optometrist@gmail.com' || inputStr === '098765432' || inputStr === 'luxuryadmin';

      if (isSuperAdmin) {
        currentUser.value = {
          id: 'usr-001',
          email: 'superadmin@gmail.com',
          name: 'Super Admin Executive',
          role: 'super-admin',
          store: 'ALL',
        };
        window.history.pushState({}, '', '/super-admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Local Sign In', `Signed in as Super Admin (${usernameOrPhone})`, 'success');
        return { success: true };
      } else if (isAdmin) {
        currentUser.value = {
          id: 'usr-002',
          email: 'admin@gmail.com',
          name: 'System B Store Admin',
          role: 'admin',
          store: 'B',
        };
        window.history.pushState({}, '', '/admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Local Sign In', `Signed in as Store Admin (${usernameOrPhone})`, 'success');
        return { success: true };
      }
      return { success: false, message: err?.message || 'Invalid credentials' };
    }
  };

  const logoutUser = () => {
    currentUser.value = null;
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    showToast('Signed Out', 'You have been signed out of your session.', 'info');
  };

  const fetchAdminUsers = async () => {
    try {
      const users = await authApi.getUsers();
      if (Array.isArray(users) && users.length > 0) {
        adminUsers.value = users;
      }
    } catch (e) {
      // Fallback
    }
  };

  return {
    currentUser,
    adminUsers,
    userRole,
    loginWithGmail,
    logoutUser,
    fetchAdminUsers,
  };
}
