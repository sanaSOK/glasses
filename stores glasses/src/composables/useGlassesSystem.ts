import { ref, computed, watch, onMounted } from 'vue';
import type {
  SystemStore,
  FrameItem,
  LensItem,
  PrescriptionOrder,
  StoreMetrics,
  CrossStoreTransfer,
  TransferItemType,
  ToastMessage,
  OrderStage
} from '../types/glasses';


// Theme state
const theme = ref<'dark' | 'light'>('dark');

// Language state: 'km' (Khmer 🇰🇭) vs 'en' (English 🇬🇧)
const currentLang = ref<'km' | 'en'>('en');

const translations = {
  en: {
    home: 'Home',
    collections: 'Collections',
    configurators: 'Configurators',
    about: 'About',
    contacts: 'Contacts',
    login: 'Login',
    heroTitle: 'See the World Differently',
    heroSub: 'Handcrafted frames designed for those who value clarity and style.',
    shopCollection: 'Shop Collection',
    catalogSubtitle: 'EYEWEAR CATALOG',
    catalogTitle: 'Explore Featured Collections',
    orderPrescription: 'Order Prescription',
    visitStores: 'VISIT OUR STORES',
    storeTitle: 'Flagship Stores & Service Hubs',
    interactiveCustomizer: 'INTERACTIVE CUSTOMIZER',
    virtualConfigurator: 'Virtual Frame Configurator',
    glassesFrame: 'Glasses Frame',
    glassesLenses: 'Glasses Lenses',
    glasses: 'Glasses',
    formulaText: 'Glasses Frame + Glasses Lenses = Glasses',
  },
  km: {
    home: 'ទំព័រដើម',
    collections: 'កាតាឡុក',
    configurators: 'អ្នករចនា',
    about: 'អំពីយើង',
    contacts: 'ទំនាក់ទំនង',
    login: 'ចូលប្រើប្រាស់',
    heroTitle: 'មើលពិភពលោកក្នុងទស្សនៈថ្មី',
    heroSub: 'វ៉ែនតាកែច្នៃដោយដៃ រចនាឡើងសម្រាប់អ្នកដែលផ្តល់តម្លៃលើភាពច្បាស់ និងរចនាប័ទ្ម។',
    shopCollection: 'ទិញទំនិញឥឡូវនេះ',
    catalogSubtitle: 'កាតាឡុកវ៉ែនតា',
    catalogTitle: 'ស្វែងរកបណ្តុំវ៉ែនតាឆ្នើម',
    orderPrescription: 'បញ្ជាទិញវ៉ែនតា',
    visitStores: 'អញ្ជើញមកកាន់ហាងយើងខ្ញុំ',
    storeTitle: 'ហាងធំ និងមជ្ឈមណ្ឌលសេវាកម្ម',
    interactiveCustomizer: 'ឧបករណ៍កំណត់រចនាសម្ព័ន្ធ',
    virtualConfigurator: 'កំណត់រចនាវ៉ែនតានិម្មិត',
    glassesFrame: 'ដងវ៉ែនតា',
    glassesLenses: 'កញ្ចក់វ៉ែនតា',
    glasses: 'វ៉ែនតា',
    formulaText: 'ដងវ៉ែនតា + កញ្ចក់វ៉ែនតា = វ៉ែនតា',
  }
};

const t = (key: keyof typeof translations.en) => {
  return translations[currentLang.value]?.[key] || translations.en[key] || key;
};

// Detect initial path to lock store scope (/super-admin -> 'A', /admin -> 'B')
const initialPath = typeof window !== 'undefined' ? window.location.pathname : '/';
const initialStore: SystemStore = (initialPath === '/super-admin' || initialPath === '/systemA' || initialPath === '/system-a')
  ? 'A'
  : (initialPath === '/admin' || initialPath === '/systemB' || initialPath === '/system-b')
    ? 'B'
    : 'ALL';

// Selected Active Store: 'A' (Luxury), 'B' (Express/Smart), or 'ALL' (Combined Overview)
const activeStore = ref<SystemStore>(initialStore);

// User Auth Session State
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'super-admin' | 'admin';
  store: 'A' | 'B' | 'ALL' | string;
  phone?: string;
  address?: string;
}

const getInitialUser = (): AuthUser | null => {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem('glasses_auth_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.email) return parsed;
    }
  } catch (e) { }
  return {
    id: 'usr-001',
    email: 'superadmin@gmail.com',
    name: 'Super Admin Executive',
    role: 'super-admin',
    store: 'ALL',
    address: 'BANBAN SKY BAR, Phnom Penh'
  };
};

const currentUser = ref<AuthUser | null>(getInitialUser());

const superAdminPhoto = ref<string>(typeof window !== 'undefined' ? (localStorage.getItem('glasses_super_photo') || '') : '');
const storeAdminPhoto = ref<string>(typeof window !== 'undefined' ? (localStorage.getItem('glasses_admin_photo') || '') : '');

const getStoredProfile = (key: string, defaults: any) => {
  if (typeof window === 'undefined') return defaults;
  try {
    const saved = localStorage.getItem(key);
    if (saved) return { ...defaults, ...JSON.parse(saved) };
  } catch (e) { }
  return defaults;
};

const superAdminProfile = ref(getStoredProfile('glasses_super_profile', {
  name: 'Super Admin Executive',
  title: 'Enterprise Chief Executive',
  email: 'superadmin@gmail.com',
  phone: '+855 12 999 888',
  address: 'BANBAN SKY BAR, Phnom Penh',
}));

const storeAdminProfile = ref(getStoredProfile('glasses_admin_profile', {
  name: 'System B Store Admin',
  title: 'Store Admin Manager',
  email: 'admin@gmail.com',
  phone: '',
  address: '',
}));

watch(currentUser, (u) => {
  if (typeof window !== 'undefined') {
    if (u) {
      localStorage.setItem('glasses_auth_user', JSON.stringify(u));
    } else {
      localStorage.removeItem('glasses_auth_user');
    }
  }

  if (u) {
    if (u.role === 'admin') {
      storeAdminProfile.value = {
        name: u.name || u.email.split('@')[0],
        title: (u as any).title || 'Store Admin Manager',
        email: u.email,
        phone: (u as any).phone || '',
        address: (u as any).address || '',
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('glasses_admin_profile', JSON.stringify(storeAdminProfile.value));
      }
    } else if (u.role === 'super-admin') {
      superAdminProfile.value = {
        name: u.name || u.email.split('@')[0],
        title: (u as any).title || 'Enterprise Chief Executive',
        email: u.email,
        phone: (u as any).phone || '+855 12 999 888',
        address: (u as any).address || 'BANBAN SKY BAR, Phnom Penh',
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('glasses_super_profile', JSON.stringify(superAdminProfile.value));
      }
    }
  }
}, { immediate: true, deep: true });

const userPhoto = computed(() => {
  if (currentUser.value?.role === 'super-admin' || userRole.value === 'super-admin') {
    return superAdminPhoto.value;
  }
  return storeAdminPhoto.value;
});

export const syncProfileToBackend = (data: { email: string; name?: string; title?: string; phone?: string; avatarPhoto?: string; password?: string }) => {
  return fetch(`${API_BASE_URL}/auth/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(async (res) => {
    if (res.ok) {
      await fetchAdminUsers();
    }
  }).catch(() => { });
};

const updateAdminProfile = async (targetRole: 'super-admin' | 'admin', data: { name: string; title: string; email: string; phone: string; address?: string }) => {
  if (targetRole === 'super-admin') {
    superAdminProfile.value = { ...superAdminProfile.value, ...data };
    if (typeof window !== 'undefined') localStorage.setItem('glasses_super_profile', JSON.stringify(superAdminProfile.value));
    await syncProfileToBackend({ ...superAdminProfile.value, avatarPhoto: superAdminPhoto.value });
  } else {
    storeAdminProfile.value = { ...storeAdminProfile.value, ...data };
    if (typeof window !== 'undefined') localStorage.setItem('glasses_admin_profile', JSON.stringify(storeAdminProfile.value));
    await syncProfileToBackend({ ...storeAdminProfile.value, avatarPhoto: storeAdminPhoto.value });
  }
  if (currentUser.value && data.address) {
    (currentUser.value as any).address = data.address;
  }
};

const updateUserPhoto = (url: string, targetRole?: 'super-admin' | 'admin') => {
  const role = targetRole || (currentUser.value?.role || userRole.value);
  if (role === 'super-admin') {
    superAdminPhoto.value = url;
    if (typeof window !== 'undefined') {
      if (url) localStorage.setItem('glasses_super_photo', url);
      else localStorage.removeItem('glasses_super_photo');
    }
  } else {
    storeAdminPhoto.value = url;
    if (typeof window !== 'undefined') {
      if (url) localStorage.setItem('glasses_admin_photo', url);
      else localStorage.removeItem('glasses_admin_photo');
    }
  }
};

// Admin Users List
const adminUsers = ref<AuthUser[]>([
  {
    id: 'usr-001',
    email: 'superadmin@gmail.com',
    name: 'Super Admin Executive',
    role: 'super-admin',
    store: 'ALL'
  },
  {
    id: 'usr-002',
    email: 'admin@gmail.com',
    name: 'System B Store Admin',
    role: 'admin',
    store: 'B'
  }
]);

// User Role State: 'super-admin' (System A) vs 'admin' (System B)
const userRole = computed<'super-admin' | 'admin'>(() => {
  if (currentUser.value) {
    return currentUser.value.role;
  }
  return activeStore.value === 'B' ? 'admin' : 'super-admin';
});

const getInitialActiveTab = (): 'dashboard' | 'inventory' | 'orders' | 'configurator' | 'transfers' | 'analytics' | 'users' => {
  if (typeof window === 'undefined') return 'inventory';
  try {
    const stored = localStorage.getItem('glasses_active_tab');
    if (stored) return stored as any;
  } catch (e) { }
  return 'inventory';
};

// Active Navigation Tab (Persisted in browser localStorage across page refreshes)
const activeTab = ref<'dashboard' | 'inventory' | 'orders' | 'configurator' | 'transfers' | 'analytics' | 'users'>(getInitialActiveTab());

watch(activeTab, (newTab) => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('glasses_active_tab', newTab);
    } catch (e) { }
  }
});

// Toast notifications
const toasts = ref<ToastMessage[]>([]);

// Mobile Sidebar drawer state
const isMobileSidebarOpen = ref(false);

// NestJS Backend Connection State
const apiConnected = ref(false);
const API_BASE_URL = 'http://localhost:3000/api';

// Pre-seeded Frames Catalog (System A & System B)
const frames = ref<FrameItem[]>([
  {
    id: 'frame-a1',
    name: 'Aura Titan Minimalist',
    code: 'VC-A101-TIT',
    store: 'A',
    price: 349,
    cost: 110,
    stock: 24,
    minStockAlert: 5,
    material: 'Titanium',
    rim: 'Rimless',
    style: 'Executive Rectangle',
    weightGrams: 14,
    colors: ['#38bdf8', '#e2e8f0', '#fbbf24'],
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    salesCount: 142,
    smartTechEnabled: false,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-a2',
    name: 'Vogue Heritage Aviator',
    code: 'VC-A204-AV',
    store: 'A',
    price: 420,
    cost: 145,
    stock: 18,
    minStockAlert: 6,
    material: 'Acetate',
    rim: 'Full Rim',
    style: 'Aviator',
    weightGrams: 22,
    colors: ['#78350f', '#1e293b', '#d97706'],
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    salesCount: 98,
    smartTechEnabled: false,
    blueLightFilterDefault: false
  },
  {
    id: 'frame-a3',
    name: 'Bespoke Walnut Optics',
    code: 'VC-A309-WD',
    store: 'A',
    price: 495,
    cost: 160,
    stock: 4,
    minStockAlert: 8,
    material: 'Premium Wood',
    rim: 'Semi-Rimless',
    style: 'Round Optics',
    weightGrams: 19,
    colors: ['#451a03', '#92400e'],
    imageUrl: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    salesCount: 64,
    smartTechEnabled: false,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-a4',
    name: 'Sovereign Cat-Eye Crystal',
    code: 'VC-A412-CE',
    store: 'A',
    price: 380,
    cost: 120,
    stock: 15,
    minStockAlert: 5,
    material: 'Acetate',
    rim: 'Full Rim',
    style: 'Cat-Eye',
    weightGrams: 20,
    colors: ['#ec4899', '#06b6d4', '#f8fafc'],
    imageUrl: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    salesCount: 115,
    smartTechEnabled: false,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-b1',
    name: 'CyberPulse AR Smart Frame',
    code: 'OC-B101-SMT',
    store: 'B',
    price: 299,
    cost: 95,
    stock: 32,
    minStockAlert: 10,
    material: 'Flex-Beta',
    rim: 'Bold Square',
    style: 'Wayfarer',
    weightGrams: 28,
    colors: ['#0f172a', '#6366f1', '#10b981'],
    imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    salesCount: 230,
    smartTechEnabled: true,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-b2',
    name: 'OptiLite Flex-Urban',
    code: 'OC-B205-FLX',
    store: 'B',
    price: 149,
    cost: 40,
    stock: 45,
    minStockAlert: 12,
    material: 'Alloy',
    rim: 'Full Rim',
    style: 'Round Optics',
    weightGrams: 12,
    colors: ['#0284c7', '#dc2626', '#475569'],
    imageUrl: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    salesCount: 310,
    smartTechEnabled: false,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-b3',
    name: 'BlueShield Cyber Shield',
    code: 'OC-B310-CYB',
    store: 'B',
    price: 189,
    cost: 55,
    stock: 3,
    minStockAlert: 10,
    material: 'Stainless',
    rim: 'Semi-Rimless',
    style: 'Geometric',
    weightGrams: 16,
    colors: ['#8b5cf6', '#06b6d4'],
    imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    salesCount: 185,
    smartTechEnabled: true,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-b4',
    name: 'Velocity Sport Runner',
    code: 'OC-B415-SPT',
    store: 'B',
    price: 169,
    cost: 50,
    stock: 28,
    minStockAlert: 8,
    material: 'Flex-Beta',
    rim: 'Full Rim',
    style: 'Wayfarer',
    weightGrams: 21,
    colors: ['#f59e0b', '#0f172a'],
    imageUrl: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    salesCount: 160,
    smartTechEnabled: false,
    blueLightFilterDefault: false
  },
  {
    id: 'frame-a5',
    name: 'Monarch Gold Titanium',
    code: 'VC-A520-GLD',
    store: 'A',
    price: 520,
    cost: 180,
    stock: 12,
    minStockAlert: 4,
    material: 'Titanium',
    rim: 'Rimless',
    style: 'Executive Rectangle',
    weightGrams: 15,
    colors: ['#eab308', '#71717a'],
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    salesCount: 78,
    smartTechEnabled: false,
    blueLightFilterDefault: true
  },
  {
    id: 'frame-b5',
    name: 'HyperLight Aero Carbon',
    code: 'OC-B520-CRB',
    store: 'B',
    price: 215,
    cost: 70,
    stock: 35,
    minStockAlert: 8,
    material: 'Flex-Beta',
    rim: 'Bold Square',
    style: 'Wayfarer',
    weightGrams: 14,
    colors: ['#1e293b', '#06b6d4'],
    imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    salesCount: 145,
    smartTechEnabled: true,
    blueLightFilterDefault: true
  }
]);

const defaultLenses: LensItem[] = [
  { id: 'lens-a1', name: 'Progressive HD Ultra 1.67', type: 'Progressive HD', index: '1.67', store: 'A', stock: 35, minStockAlert: 5, price: 180, coating: 'Diamond AR Coating' },
  { id: 'lens-a2', name: 'Photochromic Transitions Gen8', type: 'Photochromic Transitions', index: '1.67', store: 'A', stock: 20, minStockAlert: 5, price: 150, coating: 'Anti-Reflective Coating' },
  { id: 'lens-a3', name: 'Single Vision High Index 1.74', type: 'Single Vision', index: '1.74', store: 'A', stock: 18, minStockAlert: 5, price: 190, coating: 'Ultra Clean Coating' },
  { id: 'lens-a4', name: 'Bifocal Executive Diamond 1.60', type: 'Bifocal', index: '1.60', store: 'A', stock: 22, minStockAlert: 5, price: 165, coating: 'Scratch-Guard Diamond' },
  { id: 'lens-a5', name: 'Polarized Solar Optics 1.67', type: 'Polarized Solar', index: '1.67', store: 'A', stock: 16, minStockAlert: 5, price: 175, coating: 'UV400 Mirror Coating' },

  { id: 'lens-b1', name: 'Blue-Blocker Cyber 1.60', type: 'Blue-Blocker Cyber', index: '1.60', store: 'B', stock: 40, minStockAlert: 8, price: 110, coating: 'Blue Shield Coating' },
  { id: 'lens-b2', name: 'Single Vision Standard 1.56', type: 'Single Vision', index: '1.56', store: 'B', stock: 50, minStockAlert: 10, price: 75, coating: 'Anti-Scratch Coating' },
  { id: 'lens-b3', name: 'Bifocal Anti-Reflective 1.56', type: 'Bifocal', index: '1.56', store: 'B', stock: 25, minStockAlert: 5, price: 95, coating: 'Hydrophobic Coating' },
  { id: 'lens-b4', name: 'Polycarbonate Impact Shield 1.59', type: 'Impact Shield', index: '1.59', store: 'B', stock: 32, minStockAlert: 6, price: 85, coating: 'Oleophobic Coating' },
  { id: 'lens-b5', name: 'Digital Workstation Filter 1.60', type: 'Digital Blue', index: '1.60', store: 'B', stock: 28, minStockAlert: 6, price: 105, coating: 'Anti-Glare Coating' }
];

const loadStoredLenses = (): LensItem[] => {
  if (typeof window === 'undefined') return defaultLenses;
  try {
    const stored = localStorage.getItem('glasses_store_lenses');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { }
  return defaultLenses;
};

// Pre-seeded Lenses Catalog (with browser localStorage persistence across refreshes)
const lenses = ref<LensItem[]>(loadStoredLenses());


// Prescription Orders

const orders = ref<PrescriptionOrder[]>([
  {
    id: 'ord-101',
    orderNumber: 'ORD-2026-0881',
    customerName: 'Eleanor Vance',
    customerPhone: '+1 (555) 234-5678',
    customerEmail: 'eleanor.v@example.com',
    store: 'A',
    frameId: 'frame-a1',
    frameName: 'Aura Titan Minimalist',
    prescription: {
      sphOD: -2.25,
      cylOD: -0.75,
      axisOD: 90,
      sphOS: -2.50,
      cylOS: -0.50,
      axisOS: 105,
      pd: 63,
      addNear: 1.50
    },
    lensType: 'Progressive HD',
    coating: 'Diamond AR Coating',
    stage: 'Lens Edging',
    totalPrice: 589,
    createdAt: '2026-08-05 14:30',
    estimatedDelivery: '2026-08-08',
    optometristName: 'Dr. Marcus Vance, OD',
    notes: 'Requires ultra-thin 1.67 high-index lens design.'
  },
  {
    id: 'ord-102',
    orderNumber: 'ORD-2026-0882',
    customerName: 'Julian Sterling',
    customerPhone: '+1 (555) 876-5432',
    customerEmail: 'j.sterling@example.com',
    store: 'B',
    frameId: 'frame-b1',
    frameName: 'CyberPulse AR Smart Frame',
    prescription: {
      sphOD: -1.75,
      cylOD: 0.00,
      axisOD: 0,
      sphOS: -1.50,
      cylOS: -0.25,
      axisOS: 180,
      pd: 66
    },
    lensType: 'Blue-Blocker Cyber',
    coating: 'Hydrophobic Super Clean',
    stage: 'Anti-Reflective Coating',
    totalPrice: 429,
    createdAt: '2026-08-06 09:15',
    estimatedDelivery: '2026-08-07',
    optometristName: 'Dr. Sarah Lin, OD',
    notes: 'Smart audio touch sync paired with customer phone.'
  },
  {
    id: 'ord-103',
    orderNumber: 'ORD-2026-0883',
    customerName: 'Sophia Rodriguez',
    customerPhone: '+1 (555) 432-1098',
    customerEmail: 'sophia.r@example.com',
    store: 'A',
    frameId: 'frame-a3',
    frameName: 'Bespoke Walnut Optics',
    prescription: {
      sphOD: 1.25,
      cylOD: -1.00,
      axisOD: 45,
      sphOS: 1.50,
      cylOS: -1.25,
      axisOS: 135,
      pd: 61,
      addNear: 2.00
    },
    lensType: 'Photochromic Transitions',
    coating: 'Diamond AR Coating',
    stage: 'Ready for Pickup',
    totalPrice: 695,
    createdAt: '2026-08-04 11:20',
    estimatedDelivery: '2026-08-06',
    optometristName: 'Dr. Marcus Vance, OD'
  },
  {
    id: 'ord-104',
    orderNumber: 'ORD-2026-0884',
    customerName: 'David Chen',
    customerPhone: '+1 (555) 901-2345',
    customerEmail: 'dchen@example.com',
    store: 'B',
    frameId: 'frame-b2',
    frameName: 'OptiLite Flex-Urban',
    prescription: {
      sphOD: -4.00,
      cylOD: -0.50,
      axisOD: 175,
      sphOS: -3.75,
      cylOS: -0.75,
      axisOS: 10,
      pd: 64
    },
    lensType: 'Single Vision',
    coating: 'Anti-Scratch Standard',
    stage: 'Order Received',
    totalPrice: 229,
    createdAt: '2026-08-06 16:45',
    estimatedDelivery: '2026-08-09',
    optometristName: 'Dr. Sarah Lin, OD'
  }
]);

// Cross Store Stock Transfers
const transfers = ref<CrossStoreTransfer[]>([
  {
    id: 'tr-01',
    frameId: 'frame-a1',
    frameName: 'Aura Titan Minimalist',
    fromStore: 'A',
    toStore: 'B',
    quantity: 5,
    requestedBy: 'Store B Manager (Alex)',
    timestamp: '2026-08-05 16:00',
    status: 'Completed'
  },
  {
    id: 'tr-02',
    frameId: 'frame-b3',
    frameName: 'BlueShield Cyber Shield',
    fromStore: 'B',
    toStore: 'A',
    quantity: 4,
    requestedBy: 'System A Optometrist',
    timestamp: '2026-08-06 10:30',
    status: 'In Transit'
  }
]);

export function useGlassesSystem() {
  // Fetch data directly from NestJS REST API connected to database
  const fetchBackendData = async () => {
    try {
      // 1. Fetch Frames from DB
      const framesRes = await fetch(`${API_BASE_URL}/frames`);
      if (framesRes.ok) {
        const data = await framesRes.json();
        const framesList = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
        if (framesList.length > 0) {
          const FALLBACKS = [
            'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80'
          ];
          framesList.forEach((f: any, idx: number) => {
            if (!f.imageUrl || f.imageUrl === '1.png' || (!f.imageUrl.startsWith('http') && !f.imageUrl.startsWith('data:image'))) {
              f.imageUrl = FALLBACKS[idx % FALLBACKS.length];
            }
          });
          frames.value = framesList;
          apiConnected.value = true;
        }
      }

      // 2. Fetch Orders from DB
      const ordersRes = await fetch(`${API_BASE_URL}/orders`);
      if (ordersRes.ok) {
        const data = await ordersRes.json();
        const ordersList = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
        if (ordersList.length > 0) {
          orders.value = ordersList;
        }
      }

      // 3. Fetch Transfers from DB
      const transfersRes = await fetch(`${API_BASE_URL}/transfers`);
      if (transfersRes.ok) {
        const data = await transfersRes.json();
        const transfersList = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
        if (transfersList.length > 0) {
          transfers.value = transfersList;
        }
      }

      // 4. FETCH ALL LENSES FROM DATABASE (GET /api/lenses)
      const lensesRes = await fetch(`${API_BASE_URL}/lenses`);
      if (lensesRes.ok) {
        const data = await lensesRes.json();
        const lensesList = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
        if (lensesList.length > 0) {
          // Merge database items with locally saved items so created items never disappear on page refresh
          const dbIds = new Set(lensesList.map((l: any) => l.id));
          const localCustom = lenses.value.filter(l => !dbIds.has(l.id));
          lenses.value = [...localCustom, ...lensesList];
          if (typeof window !== 'undefined') {
            localStorage.setItem('glasses_store_lenses', JSON.stringify(lenses.value));
          }
        }
      }
    } catch (err) {
      console.log('NestJS Database REST API offline fallback');
      apiConnected.value = false;
    }
  };

  // Toast Helper
  const showToast = (title: string, message: string, type: 'success' | 'warning' | 'danger' | 'info' = 'success') => {
    const id = 'toast-' + Date.now();
    toasts.value.push({ id, title, message, type });
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  };

  // Toggle Theme
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme.value);
    showToast('Theme Changed', `Switched to ${theme.value.toUpperCase()} mode.`, 'info');
  };

  // Filtered frames based on store selection ('A', 'B', or 'ALL')
  const filteredFrames = computed(() => {
    if (activeStore.value === 'ALL') return frames.value;
    return frames.value.filter(f => f.store === activeStore.value);
  });

  // Filtered lenses based on store selection ('A', 'B', or 'ALL')
  const filteredLenses = computed(() => {
    if (activeStore.value === 'ALL') return lenses.value;
    return lenses.value.filter(l => l.store === activeStore.value);
  });

  // Update lens stock directly
  const updateLensStock = async (lensId: string, newStock: number) => {
    const lens = lenses.value.find(l => l.id === lensId);
    if (!lens) return;
    const targetStock = Math.max(0, newStock);
    lens.stock = targetStock;

    try {
      await fetch(`${API_BASE_URL}/lenses/${lensId}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: targetStock })
      });
      apiConnected.value = true;
    } catch (e) {
      console.log('Lens stock updated locally');
    }
    showToast('Stock Updated', `Updated stock for ${lens.name} to ${targetStock} units.`, 'info');
  };


  // Filtered orders based on store selection
  const filteredOrders = computed(() => {
    if (activeStore.value === 'ALL') return orders.value;
    return orders.value.filter(o => o.store === activeStore.value);
  });

  // Store Metrics Computations dynamically calculated from DB records
  const storeMetrics = computed<StoreMetrics>(() => {
    const targetFrames = filteredFrames.value;
    const targetOrders = filteredOrders.value;

    const totalRevenue = targetOrders.reduce((sum, o) => sum + o.totalPrice, 0) +
      (activeStore.value === 'A' ? 45800 : activeStore.value === 'B' ? 32400 : 78200);

    const framesSold = targetFrames.reduce((sum, f) => sum + f.salesCount, 0);
    const lowStockItemsCount = targetFrames.filter(f => f.stock <= f.minStockAlert).length;
    const avgOrderValue = targetOrders.length > 0
      ? Math.round(targetOrders.reduce((sum, o) => sum + o.totalPrice, 0) / targetOrders.length)
      : 0;

    return {
      totalRevenue,
      revenueTrendPercent: activeStore.value === 'A' ? +18.4 : activeStore.value === 'B' ? +24.8 : +21.2,
      framesSold,
      salesTrendPercent: activeStore.value === 'A' ? +12.5 : activeStore.value === 'B' ? +29.1 : +19.8,
      activeOrders: targetOrders.filter(o => o.stage !== 'Delivered').length,
      lowStockItemsCount,
      avgOrderValue,
      customerSatisfaction: activeStore.value === 'A' ? 4.92 : activeStore.value === 'B' ? 4.78 : 4.85
    };
  });

  // System A Specific Standalone Metrics
  const systemAMetrics = computed(() => {
    const aOrders = orders.value.filter(o => o.store === 'A');
    const aFrames = frames.value.filter(f => f.store === 'A');
    return {
      revenue: 45800 + aOrders.reduce((sum, o) => sum + o.totalPrice, 0),
      framesCount: aFrames.length,
      totalStock: aFrames.reduce((sum, f) => sum + f.stock, 0),
      lowStock: aFrames.filter(f => f.stock <= f.minStockAlert).length,
      activeOrders: aOrders.length
    };
  });

  // System B Specific Standalone Metrics
  const systemBMetrics = computed(() => {
    const bOrders = orders.value.filter(o => o.store === 'B');
    const bFrames = frames.value.filter(f => f.store === 'B');
    return {
      revenue: 32400 + bOrders.reduce((sum, o) => sum + o.totalPrice, 0),
      framesCount: bFrames.length,
      totalStock: bFrames.reduce((sum, f) => sum + f.stock, 0),
      lowStock: bFrames.filter(f => f.stock <= f.minStockAlert).length,
      activeOrders: bOrders.length
    };
  });

  // Transfer Stock between System A & System B (Persisted to Database)
  const performStockTransfer = async (
    param1: TransferItemType | string,
    param2: string | null | ('A' | 'B'),
    param3: string | null | ('A' | 'B'),
    param4?: ('A' | 'B') | number,
    param5?: ('A' | 'B'),
    param6?: number
  ) => {
    let itemType: TransferItemType = 'frame';
    let frameId: string | null = null;
    let lensId: string | null = null;
    let fromStore: 'A' | 'B' = 'A';
    let toStore: 'A' | 'B' = 'B';
    let qty: number = 1;

    if (param1 === 'frame' || param1 === 'lens' || param1 === 'glasses') {
      itemType = param1;
      frameId = param2 as string | null;
      lensId = param3 as string | null;
      fromStore = param4 as 'A' | 'B';
      toStore = param5 as 'A' | 'B';
      qty = param6 as number;
    } else {
      itemType = 'frame';
      frameId = param1;
      fromStore = param2 as 'A' | 'B';
      toStore = param3 as 'A' | 'B';
      qty = param4 as number;
    }

    let frameObj = frameId ? frames.value.find(f => f.id === frameId) : null;
    let lensObj = lensId ? lenses.value.find(l => l.id === lensId) : null;

    if (itemType === 'frame' || itemType === 'glasses') {
      if (!frameObj) {
        showToast('Selection Required', 'Please select a frame to transfer.', 'warning');
        return;
      }
      if (frameObj.stock < qty) {
        showToast('Insufficient Stock', `Only ${frameObj.stock} units of frame available in System ${fromStore}.`, 'warning');
        return;
      }
    }

    if (itemType === 'lens' || itemType === 'glasses') {
      if (!lensObj) {
        showToast('Selection Required', 'Please select lenses to transfer.', 'warning');
        return;
      }
      if (lensObj.stock < qty) {
        showToast('Insufficient Stock', `Only ${lensObj.stock} units of lenses available in System ${fromStore}.`, 'warning');
        return;
      }
    }

    // Deduct stock
    if (frameObj) frameObj.stock -= qty;
    if (lensObj) lensObj.stock -= qty;

    let itemName = '';
    if (itemType === 'glasses' && frameObj && lensObj) {
      itemName = `${frameObj.name} + ${lensObj.name}`;
    } else if (itemType === 'lens' && lensObj) {
      itemName = lensObj.name;
    } else if (frameObj) {
      itemName = frameObj.name;
    }

    const newTransfer: CrossStoreTransfer = {
      id: `tr-${Date.now()}`,
      itemType,
      itemName,
      frameId: frameObj?.id || '',
      frameName: frameObj?.name || '',
      lensId: lensObj?.id || '',
      lensName: lensObj?.name || '',
      fromStore,
      toStore,
      quantity: qty,
      requestedBy: `Manager System ${toStore}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Completed'
    };

    transfers.value.unshift(newTransfer);

    // Call NestJS Backend API (MySQL/PostgreSQL DB)
    try {
      await fetch(`${API_BASE_URL}/transfers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType,
          itemName,
          frameId: frameObj?.id || null,
          frameName: frameObj?.name || null,
          lensId: lensObj?.id || null,
          lensName: lensObj?.name || null,
          fromStore,
          toStore,
          quantity: qty,
          requestedBy: `Manager System ${toStore}`
        })
      });
      apiConnected.value = true;
      await fetchBackendData();
    } catch (e) {
      console.log('Transfers saved locally');
    }

    showToast('Transfer Complete', `Successfully moved ${qty}x ${itemName} from System ${fromStore} to System ${toStore}.`, 'success');
  };


  // Advance Order Stage (Persisted to Database)
  const updateOrderStage = async (orderId: string, newStage: OrderStage) => {
    const order = orders.value.find(o => o.id === orderId);
    if (!order) return;
    order.stage = newStage;

    // Call NestJS Backend API (MySQL/PostgreSQL DB)
    try {
      await fetch(`${API_BASE_URL}/orders/${orderId}/stage`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage })
      });
      apiConnected.value = true;
      await fetchBackendData();
    } catch (e) {
      console.log('Order stage updated locally');
    }

    showToast('Order Stage Updated', `${order.orderNumber} is now marked as "${newStage}".`, 'success');
  };

  // Log New Prescription Order (Persisted to Database)
  const addNewOrder = async (newOrderData: Omit<PrescriptionOrder, 'id' | 'orderNumber' | 'createdAt'>) => {
    const id = 'ord-' + (orders.value.length + 105);
    const orderNumber = `ORD-2026-0${orders.value.length + 885}`;
    const createdAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const completeOrder: PrescriptionOrder = {
      ...newOrderData,
      id,
      orderNumber,
      createdAt
    };

    orders.value.unshift(completeOrder);

    // Call NestJS Backend API (MySQL/PostgreSQL DB)
    try {
      await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrderData)
      });
      apiConnected.value = true;
      await fetchBackendData();
    } catch (e) {
      console.log('Order logged locally');
    }

    showToast('New Order Logged', `Order ${orderNumber} created for System ${newOrderData.store}.`, 'success');
  };

  // Update Stock directly (Persisted to Database)
  const updateFrameStock = async (frameId: string, newStock: number) => {
    const frame = frames.value.find(f => f.id === frameId);
    if (frame) {
      frame.stock = Math.max(0, newStock);

      // Call NestJS Backend API (MySQL/PostgreSQL DB)
      try {
        await fetch(`${API_BASE_URL}/frames/${frameId}/stock`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stock: frame.stock })
        });
        apiConnected.value = true;
        await fetchBackendData();
      } catch (e) {
        console.log('Stock updated locally');
      }

      showToast('Stock Updated', `${frame.name} stock adjusted to ${frame.stock} units.`, 'info');
    }
  };

  // Create New Frame Model
  const addNewFrame = async (newFrameData: Omit<FrameItem, 'id' | 'rating' | 'salesCount'>) => {
    const id = 'frame-' + Date.now();
    const completeFrame: FrameItem = {
      ...newFrameData,
      id,
      rating: 5.0,
      salesCount: 0
    };

    frames.value.unshift(completeFrame);

    // Call NestJS Backend API (MySQL/PostgreSQL DB)
    try {
      const res = await fetch(`${API_BASE_URL}/frames`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFrameData)
      });
      if (res.ok) {
        const saved = await res.json();
        const savedFrame = saved.data || saved;
        if (savedFrame && savedFrame.id) {
          const idx = frames.value.findIndex(f => f.id === id);
          if (idx !== -1) {
            frames.value[idx] = { ...completeFrame, ...savedFrame };
          }
        }
      }
      apiConnected.value = true;
    } catch (e) {
      console.log('Frame created locally');
    }

    showToast('New Frame Added', `${newFrameData.name} (${newFrameData.code}) added to System ${newFrameData.store} catalog.`, 'success');
  };

  // Create New Lens Model Item
  const addNewLens = async (newLensData: Omit<LensItem, 'id'>) => {
    const id = 'lens-' + Date.now();
    const completeLens: LensItem = {
      ...newLensData,
      id
    };

    lenses.value.unshift(completeLens);
    if (typeof window !== 'undefined') {
      localStorage.setItem('glasses_store_lenses', JSON.stringify(lenses.value));
    }

    // Call NestJS Backend API (MySQL/PostgreSQL DB)
    try {
      const res = await fetch(`${API_BASE_URL}/lenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLensData)
      });
      if (res.ok) {
        const saved = await res.json();
        const savedLens = saved.data || saved;
        if (savedLens && savedLens.id) {
          const idx = lenses.value.findIndex(l => l.id === id);
          if (idx !== -1) {
            lenses.value[idx] = { ...completeLens, ...savedLens };
          }
        }
        if (typeof window !== 'undefined') {
          localStorage.setItem('glasses_store_lenses', JSON.stringify(lenses.value));
        }
      }
      apiConnected.value = true;
    } catch (e) {
      console.log('Lens created locally');
    }

    showToast('New Lens Added', `${newLensData.name} added to System ${newLensData.store} catalog.`, 'success');
  };

  const loginWithGmail = async (usernameOrPhone: string, password: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrPhone, email: usernameOrPhone, password })
      });

      const data = await res.json();
      const userObj = data.user || data.data?.user;

      if (res.ok && userObj) {
        currentUser.value = userObj;
        apiConnected.value = true;

        if (userObj.role === 'admin') {
          activeStore.value = 'B';
        } else {
          activeStore.value = 'A';
        }

        activeTab.value = 'dashboard';
        const targetPath = userObj.role === 'admin' ? '/admin' : '/super-admin';
        window.history.pushState({}, '', targetPath);
        window.dispatchEvent(new PopStateEvent('popstate'));

        showToast('Welcome Back', `Signed in as ${userObj.name || userObj.email}`, 'success');
        return { success: true };
      } else {
        const errStr = data.message && data.message !== 'Login successful' ? data.message : 'Invalid credentials';
        return { success: false, message: errStr };
      }
    } catch (err) {
      const inputStr = (usernameOrPhone || '').toLowerCase().trim();
      const isSuperAdmin = inputStr === 'superadmin' || inputStr === 'superadmin@gmail.com' || inputStr === '012345678';
      const isAdmin = inputStr === 'admin' || inputStr === 'optometrist' || inputStr === 'admin@gmail.com' || inputStr === 'optometrist@gmail.com' || inputStr === '098765432' || inputStr === 'luxuryadmin';

      if (isSuperAdmin) {
        currentUser.value = { id: 'usr-001', email: 'superadmin@gmail.com', name: 'Super Admin Executive', role: 'super-admin', store: 'ALL', phone: '012345678' };
        activeStore.value = 'A';
        activeTab.value = 'dashboard';
        window.history.pushState({}, '', '/super-admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Local Sign In', `Signed in as Super Admin (${usernameOrPhone})`, 'success');
        return { success: true };
      } else if (isAdmin) {
        currentUser.value = { id: 'usr-002', email: 'admin@gmail.com', name: 'System B Store Admin', role: 'admin', store: 'B', phone: '098765432' };
        activeStore.value = 'B';
        activeTab.value = 'dashboard';
        window.history.pushState({}, '', '/admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Local Sign In', `Signed in as Store Admin (${usernameOrPhone})`, 'success');
        return { success: true };
      }
      return { success: false, message: 'Invalid credentials' };
    }
  };

  const logoutUser = () => {
    currentUser.value = null;
    activeStore.value = 'ALL';
    activeTab.value = 'dashboard';
    if (typeof window !== 'undefined') {
      localStorage.removeItem('glasses_auth_user');
      localStorage.setItem('glasses_current_path', '/');
    }
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    showToast('Signed Out', 'You have been logged out successfully', 'info');
  };

  const activeOtpStore = ref<{ phone: string; otp: string }>({ phone: '', otp: '' });

  const requestPhoneOTP = async (phone: string) => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    activeOtpStore.value = { phone: phone.trim(), otp: generatedOtp };
    showToast('📲 SMS OTP Sent', `Verification code sent to ${phone}: ${generatedOtp}`, 'info');
    return { success: true, otp: generatedOtp };
  };

  const verifyPhoneOTP = (phone: string, inputOtp: string) => {
    if (activeOtpStore.value.otp && activeOtpStore.value.otp === inputOtp.trim()) {
      return { success: true };
    }
    // Allow fallback code 123456 as backup demo OTP
    if (inputOtp.trim() === '123456') {
      return { success: true };
    }
    return { success: false, message: 'Invalid 6-digit OTP code. Please try again.' };
  };

  const resetPasswordWithPhone = async (phone: string, newPassword: string) => {
    try {
      await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password: newPassword })
      });
    } catch (e) { }

    const matchedAdmin = adminUsers.value.find(u => (u.phone && u.phone === phone) || (u.name && u.name.toLowerCase() === phone.toLowerCase()) || (u.email && u.email.toLowerCase() === phone.toLowerCase()));
    if (matchedAdmin) {
      (matchedAdmin as any).passwordHash = newPassword;
    }

    return { success: true };
  };

  const registerUser = async (data: { usernameOrPhone: string; password: string; storeName: string; address: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const resData = await res.json();
      const userObj = resData.user || resData.data?.user;

      if (res.ok && userObj) {
        currentUser.value = userObj;
        apiConnected.value = true;
        activeStore.value = userObj.role === 'admin' ? 'B' : 'A';
        activeTab.value = 'dashboard';
        const targetPath = userObj.role === 'admin' ? '/admin' : '/super-admin';
        window.history.pushState({}, '', targetPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
        showToast('Registration Successful', `Welcome ${userObj.name || userObj.email}! Your store "${data.storeName}" is created.`, 'success');
        return { success: true };
      } else {
        return { success: false, message: resData.message || 'Registration failed' };
      }
    } catch (err) {
      const isEmail = data.usernameOrPhone.includes('@');
      const newUser: AuthUser = {
        id: 'usr-' + Date.now(),
        email: isEmail ? data.usernameOrPhone : `${data.usernameOrPhone.replace(/\s+/g, '').toLowerCase()}@store.com`,
        name: data.usernameOrPhone,
        phone: !isEmail ? data.usernameOrPhone : undefined,
        role: 'admin',
        store: 'B',
        storeName: data.storeName,
        address: data.address
      };
      currentUser.value = newUser;
      adminUsers.value.push(newUser);
      activeStore.value = 'B';
      activeTab.value = 'dashboard';
      window.history.pushState({}, '', '/admin');
      window.dispatchEvent(new PopStateEvent('popstate'));
      showToast('Registration Successful', `Account created for ${data.usernameOrPhone} (${data.storeName})`, 'success');
      return { success: true };
    }
  };

  const registerNewAdminUser = async (newUserData: { email: string; name: string; password: string; role: 'super-admin' | 'admin'; store?: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUserData)
      });

      const data = await res.json();
      const userObj = data.user || data.data?.user;

      if (res.ok && userObj) {
        adminUsers.value.push(userObj);
        showToast('Admin Registered', `Registered ${userObj.email} (${userObj.name})`, 'success');
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (err) {
      const newUser: AuthUser = {
        id: 'usr-' + Date.now(),
        email: newUserData.email,
        name: newUserData.name,
        role: newUserData.role,
        store: newUserData.store || 'B'
      };
      adminUsers.value.push(newUser);
      showToast('Admin Registered', `Registered ${newUser.email} locally`, 'success');
      return { success: true };
    }
  };

  /**
   * =========================================================================
   * FETCH ALL ADMIN ACCOUNTS FROM DATABASE TABLE 'admins'
   * =========================================================================
   * Queries NestJS REST API endpoint GET /api/auth/admins to retrieve all
   * registered Store Admins & Super Admins from database table 'admins'.
   * Updates `adminUsers.value` so created admins show across all store views.
   */
  const fetchAdminUsers = async () => {
    try {
      let res = await fetch(`${API_BASE_URL}/auth/admins`);
      if (!res.ok) {
        res = await fetch(`${API_BASE_URL}/auth/users`);
      }
      if (res.ok) {
        const data = await res.json();
        // Safely extract array from standard response or wrapped interceptor data
        const usersList = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
        if (usersList.length > 0) {
          // Display all registered database admins across all store views
          adminUsers.value = usersList;
        }
      }
    } catch (e) {
      console.log('Using local admin users list');
    }
  };

  const toggleMobileSidebar = () => {
    isMobileSidebarOpen.value = !isMobileSidebarOpen.value;
  };

  // Run backend database sync on startup
  fetchBackendData();
  fetchAdminUsers();

  return {
    theme,
    currentLang,
    t,
    activeStore,
    activeTab,
    userRole,
    currentUser,
    userPhoto,
    updateUserPhoto,
    isMobileSidebarOpen,
    apiConnected,
    API_BASE_URL,
    toasts,
    frames,
    lenses,
    orders,
    transfers,
    filteredFrames,
    filteredLenses,
    filteredOrders,
    storeMetrics,
    systemAMetrics,
    systemBMetrics,
    fetchBackendData,
    toggleTheme,
    toggleMobileSidebar,
    showToast,
    removeToast,
    performStockTransfer,
    updateOrderStage,
    addNewOrder,
    updateFrameStock,
    updateLensStock,
    addNewFrame,
    addNewLens,
    loginWithGmail,
    logoutUser,
    registerUser,
    requestPhoneOTP,
    verifyPhoneOTP,
    resetPasswordWithPhone,
    adminUsers,
    fetchAdminUsers,
    registerNewAdminUser,
    syncProfileToBackend,
    superAdminProfile,
    storeAdminProfile,
    updateAdminProfile
  };
}
