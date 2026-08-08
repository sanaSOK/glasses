import { ref, computed } from 'vue';

// Simple, robust client-side history router for Vue 3 supporting Role Portals
const currentPath = ref(window.location.pathname);

window.addEventListener('popstate', () => {
  currentPath.value = window.location.pathname;
});

export function useRouter() {
  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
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
    currentPath.value === '/' || 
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
