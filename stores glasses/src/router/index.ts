import { ref, computed } from 'vue';

// Read initial route path from browser location or saved localStorage
const getInitialPath = (): string => {
  if (typeof window === 'undefined') return '/super-admin';
  const urlPath = window.location.pathname;
  if (urlPath && urlPath !== '/') {
    localStorage.setItem('glasses_current_path', urlPath);
    return urlPath;
  }
  const stored = localStorage.getItem('glasses_current_path');
  return stored || '/super-admin';
};

const currentPath = ref(getInitialPath());

if (typeof window !== 'undefined') {
  // Sync URL bar on load if staying on stored portal path
  if (window.location.pathname === '/' && currentPath.value && currentPath.value !== '/') {
    window.history.replaceState({}, '', currentPath.value);
  }

  window.addEventListener('popstate', () => {
    currentPath.value = window.location.pathname;
    localStorage.setItem('glasses_current_path', window.location.pathname);
  });
}

export function useRouter() {
  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      localStorage.setItem('glasses_current_path', path);
    }
    currentPath.value = path;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route matches
  const isSuperAdmin = computed(() => 
    currentPath.value === '/super-admin' || 
    currentPath.value === '/systemA' || 
    currentPath.value === '/system-a'
  );

  const isStoreAdmin = computed(() => 
    currentPath.value === '/admin' || 
    currentPath.value === '/systemB' || 
    currentPath.value === '/system-b'
  );

  const isMaster = computed(() => 
    currentPath.value === '/master' || 
    currentPath.value === '/all'
  );

  const isPublicWebsite = computed(() => 
    currentPath.value === '/store' || 
    currentPath.value === '/public'
  );

  return {
    currentPath,
    navigateTo,
    isSuperAdmin,
    isStoreAdmin,
    isMaster,
    isPublicWebsite
  };
}
