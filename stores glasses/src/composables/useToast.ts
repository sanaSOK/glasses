import { ref } from 'vue';
import type { ToastMessage } from '../types/toast';

const toasts = ref<ToastMessage[]>([]);

export function useToast() {
  const showToast = (
    title: string,
    message: string,
    type: 'success' | 'warning' | 'danger' | 'info' = 'success',
  ) => {
    const id = 'toast-' + Date.now();
    toasts.value.push({ id, title, message, type });
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  };

  return {
    toasts,
    showToast,
    removeToast,
  };
}
