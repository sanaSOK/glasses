<template>
  <div class="public-website animate-fade-in">
    <!-- Top Public Header Bar -->
    <header class="public-header glass-panel">
      <div class="header-inner">
        <!-- Brand Logo -->
        <div class="brand-logo" @click="selectedCategory = 'ALL'">
          <div class="logo-icon-box">
            <Icon name="glasses" size="26" color="#06b6d4" />
          </div>
          <div>
            <h1 class="brand-name">VisionCraft <span class="brand-accent">& OptiCare</span></h1>
            <span class="brand-tagline">Bespoke Luxury & Smart AR Eyewear</span>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="public-nav">
          <button class="nav-link" @click="scrollToSection('hero')">
            {{ t('home') }}
          </button>
          <button class="nav-link" @click="scrollToSection('connections')">
            Connections
          </button>
          <button class="nav-link" @click="scrollToSection('customizer')">
            {{ t('configurators') }}
          </button>
          <button class="nav-link" @click="scrollToSection('stores')">
            {{ t('about') }}
          </button>
          <button class="nav-link nav-store-link" @click="scrollToSection('footer')" title="Scroll to Contacts & Footer">
            <Icon name="map-pin-circle" size="18" color="#06b6d4" />
            <span>{{ t('contacts') }}</span>
          </button>
        </nav>

        <!-- Right Side Header Controls -->
        <div class="header-right-controls">
          <!-- Database Sync Badge -->
          <button class="sync-badge" @click="handleSync" title="Sync live database records">
            <span class="pulse-dot"></span>
            <span>Sync DB</span>
          </button>

          <!-- Single Active Flag Toggle Button (Clicking toggles language and switches active flag) -->
          <button 
            class="single-flag-btn" 
            @click="currentLang = currentLang === 'km' ? 'en' : 'km'"
            :title="currentLang === 'km' ? 'ភាសាខ្មែរ (ចុចដើម្បីប្តូរទៅ English)' : 'English (Click to switch to ភាសាខ្មែរ)'"
          >
            <img 
              v-if="currentLang === 'km'" 
              src="https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Cambodia.svg" 
              alt="Khmer Flag" 
              class="flag-single-img" 
            />
            <img 
              v-else 
              src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg" 
              alt="English Flag" 
              class="flag-single-img" 
            />
          </button>

          <!-- Theme Toggle (Dark / Light mode) -->
          <button class="theme-btn" @click="toggleTheme" :title="`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`">
            <Icon :name="theme === 'dark' ? 'sun' : 'moon'" size="20" />
          </button>

          <!-- Top-Right Login Button -->
          <button class="btn-login-header" @click="$emit('open-login-modal')">
            <Icon name="user" size="18" />
            <span>{{ t('login') }}</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Fullscreen Image Background Hero Section with 4 Auto-Scrolling Slides -->
    <section id="hero" class="hero-section hero-fullscreen">
      <!-- 4 Background Glasses Slides with Left-to-Right Auto Animation -->
      <div class="hero-bg-slider">
        <div 
          v-for="(bgImg, idx) in heroBgImages" 
          :key="idx" 
          class="hero-bg-slide"
          :class="{ active: currentBgIndex === idx }"
          :style="{ backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.65) 100%), url(${bgImg})` }"
        ></div>
      </div>

      <!-- Slide Indicator Dots -->
      <div class="hero-bg-dots">
        <button 
          v-for="(_, idx) in heroBgImages" 
          :key="idx" 
          class="dot-btn" 
          :class="{ active: currentBgIndex === idx }"
          @click="currentBgIndex = idx; startBgTimer();"
          :title="`Go to slide ${idx + 1}`"
        ></button>
      </div>

      <div class="hero-fullscreen-content">
        <h1 class="hero-serif-title">{{ t('heroTitle') }}</h1>
        <p class="hero-serif-sub">{{ t('heroSub') }}</p>
        <button class="btn-shop-connection" @click="scrollToSection('connections')">
          View Store Connections
        </button>
      </div>
    </section>

    <!-- Connections Section: Real Database Admin Profiles -->
    <section id="connections" class="connections-section">
      <div class="section-header center">
        <span class="section-subtitle">STORE CONNECTIONS</span>
        <h2 class="section-title">Verified Store Admin Profiles</h2>
        <p class="section-desc">Connected live with active admin accounts from MySQL database table `admins`</p>
      </div>

      <div class="admin-profiles-grid">
        <div 
          v-for="adm in adminUsers" 
          :key="adm.id" 
          class="glass-panel admin-profile-card"
          :class="adm.role === 'super-admin' ? 'card-super' : 'card-admin'"
        >
          <div class="adm-card-top">
            <img v-if="adm.avatarPhoto" :src="adm.avatarPhoto" class="adm-avatar-img" alt="Admin Photo" />
            <div v-else class="adm-avatar-circle" :class="adm.role === 'super-admin' ? 'av-super' : 'av-admin'">
              {{ (adm.name || adm.email).charAt(0).toUpperCase() }}
            </div>
            <div class="adm-header-info">
              <span class="adm-role-chip" :class="adm.role === 'super-admin' ? 'chip-super' : 'chip-admin'">
                {{ adm.role === 'super-admin' ? '👑 Super Admin' : '🛡️ Store Admin' }}
              </span>
              <h3 class="adm-name">{{ adm.name || 'Store Manager' }}</h3>
              <span class="adm-email">{{ adm.email }}</span>
            </div>
          </div>

          <div class="adm-card-details">
            <div class="adm-detail-item">
              <span class="lbl">Assigned Store:</span>
              <span class="val cyan">Store {{ adm.store || 'B' }}</span>
            </div>
            <div class="adm-detail-item" v-if="adm.phone">
              <span class="lbl">Contact Phone:</span>
              <span class="val">{{ adm.phone }}</span>
            </div>
            <div class="adm-detail-item">
              <span class="lbl">Store Location:</span>
              <span class="val location-val">📍 {{ adm.address || (adm.role === 'super-admin' ? 'BANBAN SKY BAR, Phnom Penh' : 'Phnom Penh, Cambodia') }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Customizer Section -->
    <section id="customizer" class="customizer-section">
      <div class="glass-panel customizer-container">
        <div class="customizer-intro">
          <span class="section-subtitle">INTERACTIVE CUSTOMIZER</span>
          <h2>Virtual Frame Configurator</h2>
          <p>Customize rim style, lens coatings, blue-light filter options, and optical parameters in real time.</p>
        </div>
        <FrameConfigurator />
      </div>
    </section>

    <!-- Store Locations Section -->
    <section id="stores" class="stores-section">
      <StoreMapComponent />
    </section>

    <!-- Animated Public Footer Area -->
    <footer id="footer" class="new_footer_area bg_color glass-panel">
      <div class="new_footer_top">
        <div class="footer-container">
          <div class="footer-grid">
            <!-- Brand & Socials Column -->
            <div class="footer-col brand-col">
              <div class="company_widget">
                <div class="brand-logo-footer">
                  <div class="logo-icon-box">
                    <Icon name="glasses" size="26" color="#06b6d4" />
                  </div>
                  <div>
                    <h3 class="brand-name">VisionCraft <span class="brand-accent">& OptiCare</span></h3>
                    <span class="brand-tagline">Bespoke Luxury & Smart AR Eyewear</span>
                  </div>
                </div>

                <p class="company-desc">
                  Welcome to <strong>VisionCraft & OptiCare</strong> — Precision optics, handcrafted Japanese Titanium, aerospace-grade Acetate, and CyberPulse Smart AR Audio frames.
                </p>

                <div class="feature-media">
                  <h4 class="social-title">Social Channels:</h4>
                  <ul class="social-list">
                    <li>
                      <a href="https://www.facebook.com/sana.sok.11092005" class="social-icon facebook" title="Facebook">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://www.instagram.com/nasakazi" class="social-icon instagram" title="Instagram" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://t.me/SAKIAYUU" class="social-icon telegram" title="Telegram">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://github.com/sanaSOK" class="social-icon github" title="GitHub">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Quick Links Column -->
            <div class="footer-col">
              <div class="f_widget about-widget">
                <h3 class="f-title">Quick Links</h3>
                <ul class="f_list">
                  <li><a href="#hero" @click.prevent="scrollToSection('hero')">Home</a></li>
                  <li><a href="#connections" @click.prevent="scrollToSection('connections')">Connections</a></li>
                  <li><a href="#customizer" @click.prevent="scrollToSection('customizer')">Configurators</a></li>
                  <li><a href="#stores" @click.prevent="scrollToSection('stores')">About</a></li>
                  <li><a href="#" @click.prevent="openGoogleMaps">Contacts</a></li>
                </ul>
              </div>
            </div>

            <!-- Systems & Hubs Column -->
            <div class="footer-col">
              <div class="f_widget about-widget">
                <h3 class="f-title">Optics Systems</h3>
                <ul class="f_list">
                  <li><a href="#" @click.prevent="filterStore('A')">👑 System A Luxury Boutique</a></li>
                  <li><a href="#" @click.prevent="filterStore('B')">🛡️ System B Smart AR Hub</a></li>
                  <li><a href="#" @click.prevent="scrollToSection('customizer')">Virtual Frame Configurator</a></li>
                  <li><a href="#" @click.prevent="openGoogleMaps">BANBAN SKY BAR Flagship</a></li>
                  <li><a href="#" @click.prevent="$emit('open-login-modal')">🔐 Portal Sign In</a></li>
                </ul>
              </div>
            </div>

            <!-- Contact Info Column -->
            <div class="footer-col">
              <div class="f_widget about-widget">
                <h3 class="f-title">Contact & Location</h3>
                <ul class="f_list contact-list">
                  <li>
                    <a href="tel:(+855)66737549"><Icon name="eye" size="16" color="#06b6d4" /> (+855) 66 737 549</a>
                  </li>
                  <li class="email-item">
                    <a href="mailto:sanasokitc2023@gmail.com"><Icon name="check-circle" size="16" color="#06b6d4" /> sanasokitc2023@gmail.com</a>
                  </li>
                  <li>
                    <a href="#" @click.prevent="openGoogleMaps">
                      <Icon name="map-pin-circle" size="18" color="#06b6d4" />
                      <span>BANBAN SKY BAR, Phnom Penh, Cambodia</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Telegram QR Code Column -->
            <div class="footer-col qr-col">
              <div class="f_widget qr-widget">
                <h3 class="f-title">Telegram QR Code</h3>
                <div class="footer-qr-card glass-panel">
                  <div class="qr-img-wrapper">
                    <img 
                      src="/telegram-qr.png" 
                      alt="Telegram QR Code" 
                      class="footer-qr-img" 
                    />
                  </div>
                  <div class="qr-info-label">
                    <span>Scan with Telegram</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Animation Background (City Skyline, Volks Car, Cyclist) -->
        <div class="footer_bg">
          <div class="footer_bg_one"></div>
          <div class="footer_bg_two"></div>
        </div>
      </div>

      <!-- Footer Bottom Copyright Bar -->
      <div class="footer_bottom">
        <div class="footer-container">
          <p>© Copyright 2026 by VisionCraft & OptiCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import { useRouter } from '../router';
import Icon from '../components/common/Icon.vue';
import FrameConfigurator from '../components/frames/FrameConfigurator.vue';
import StoreMapComponent from '../components/stores/StoreMapComponent.vue';

defineEmits(['open-order-modal', 'open-login-modal', 'open-signup-modal']);

const { 
  frames, 
  adminUsers,
  fetchAdminUsers,
  theme, 
  toggleTheme, 
  currentLang,
  t,
  currentUser, 
  fetchBackendData, 
  showToast 
} = useGlassesSystem();
const { navigateTo } = useRouter();

const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/BANBAN+SKY+BAR/@11.579594,104.8630242,15.64z/data=!4m6!3m5!1s0x31095160c3bb4f6d:0x4beab592de157823!8m2!3d11.5791972!4d104.8706526!16s%2Fg%2F11swpvls7p?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D';

const openGoogleMaps = () => {
  window.open(GOOGLE_MAPS_URL, '_blank', 'noopener,noreferrer');
};

const selectedCategory = ref<string>('ALL');

// --- Background Glasses Carousel (4 Images with 2s Auto Transition Left to Right) ---
const heroBgImages = [
  'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1920&q=80'
];

const currentBgIndex = ref(0);
let bgTimer: ReturnType<typeof setInterval> | null = null;

const startBgTimer = () => {
  if (bgTimer) clearInterval(bgTimer);
  bgTimer = setInterval(() => {
    currentBgIndex.value = (currentBgIndex.value + 1) % heroBgImages.length;
  }, 2000);
};

const handleImgError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  if (img) {
    img.src = 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80';
  }
};



onMounted(() => {
  startBgTimer();
  fetchAdminUsers();
});

onUnmounted(() => {
  if (bgTimer) clearInterval(bgTimer);
});

const availableStoreSystems = computed(() => {
  const storesSet = new Set<string>();
  frames.value.forEach(f => {
    if (f.store) storesSet.add(f.store);
  });
  return Array.from(storesSet);
});

const getStoreFrameCount = (storeName: string) => {
  return frames.value.filter(f => f.store === storeName).length;
};

const displayFrames = computed(() => {
  if (selectedCategory.value === 'ALL') return frames.value;
  return frames.value.filter(f => f.store === selectedCategory.value);
});

const filterStore = (store: string) => {
  selectedCategory.value = store;
  scrollToSection('catalog');
};

const scrollToSection = (id: string) => {
  let targetId = id;
  if (id === 'catalog' || id === 'connection') {
    targetId = 'connections';
  } else if (id === 'contacts' || id === 'contact') {
    targetId = 'footer';
  }
  const el = document.getElementById(targetId) || document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const handleSync = async () => {
  await fetchBackendData();
  showToast('Database Synced', 'Refreshed live eyewear records from database', 'info');
};

const goToAdminPortal = () => {
  if (currentUser.value?.role === 'admin') {
    navigateTo('/admin');
  } else {
    navigateTo('/super-admin');
  }
};
</script>

<style scoped>
.public-website {
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 100%;
}

.public-header {
  position: sticky;
  top: 12px;
  z-index: 50;
  padding: 14px 28px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.logo-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.1;
}

.brand-accent {
  background: var(--system-a-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.brand-tagline {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.public-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 99px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover, &.active {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
}

.header-right-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sync-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 99px;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #10b981;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.theme-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.single-flag-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--border-highlight);
    transform: translateY(-1px);
  }
}

.flag-single-img {
  width: 24px;
  height: 16px;
  object-fit: cover;
  border-radius: 3px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
}

.btn-login-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 99px;
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-size: 0.88rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(6, 182, 212, 0.4);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6);
  }
}

.auth-header-btn-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-signup-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 99px;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #10b981;
  font-size: 0.88rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(16, 185, 129, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }
}

.user-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 99px;
}

.u-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--system-a-color);
  color: #fff;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.u-meta {
  display: flex;
  flex-direction: column;
}

.u-email {
  font-size: 0.78rem;
  font-weight: 700;
  max-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.u-role {
  font-size: 0.65rem;
  color: var(--text-dim);
}

.btn-portal {
  background: rgba(6, 182, 212, 0.2);
  border: 1px solid rgba(6, 182, 212, 0.4);
  color: #06b6d4;
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
}

.hero-section {
  padding: 0;
}

.hero-fullscreen {
  position: relative;
  min-height: 82vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--border-color);
  padding: 60px 24px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
  background: #0d1321;
}

.hero-bg-slider {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
}

.hero-bg-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: translateX(-100%) scale(1.05);
  transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1), opacity 1.2s ease-in-out;
}

.hero-bg-slide.active {
  opacity: 1;
  transform: translateX(0) scale(1);
  z-index: 2;
}

.hero-bg-dots {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  gap: 10px;
}

.dot-btn {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot-btn.active {
  background: #ffffff;
  width: 32px;
  border-radius: 99px;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
}

.hero-fullscreen-content {
  position: relative;
  z-index: 5;
  max-width: 780px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.hero-serif-title {
  font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
  font-size: 3.6rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.7);
}

.hero-serif-sub {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 500;
  max-width: 620px;
  line-height: 1.6;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
}

.btn-shop-connection {
  margin-top: 14px;
  padding: 16px 40px;
  border-radius: 99px;
  background: #ffffff;
  color: #0d1321;
  font-size: 1.05rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  transition: all 0.25s ease;
}

.btn-shop-connection:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 12px 36px rgba(255, 255, 255, 0.35);
  background: #f8fafc;
}

.hero-text-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 99px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.3);
  color: #06b6d4;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  width: fit-content;
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 900;
  line-height: 1.15;
}

.title-gradient {
  background: linear-gradient(135deg, #06b6d4, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  font-size: 1.05rem;
  color: var(--text-muted);
  line-height: 1.6;
}

.hero-cta-group {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 10px;
}

.btn-hero-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: var(--radius-md);
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 18px rgba(6, 182, 212, 0.4);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(6, 182, 212, 0.6);
  }
}

.btn-hero-secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: var(--radius-md);
  background: rgba(168, 85, 247, 0.15);
  border: 1px solid rgba(168, 85, 247, 0.4);
  color: #c084fc;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(168, 85, 247, 0.25);
    transform: translateY(-2px);
  }
}

.btn-hero-outline {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-main);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
}

.hero-features {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.feat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
}

.hero-product-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-color: rgba(6, 182, 212, 0.3);
}

.card-tag-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tag-system-a {
  font-size: 0.76rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 99px;
  background: rgba(6, 182, 212, 0.15);
  color: #06b6d4;
  border: 1px solid rgba(6, 182, 212, 0.3);
}

.tag-price {
  font-size: 1.3rem;
  font-weight: 900;
  color: #06b6d4;
}

.hero-card-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.card-footer-info {
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3 { font-size: 1.2rem; font-weight: 800; }
  p { font-size: 0.85rem; color: var(--text-dim); }
}

.btn-order-now {
  width: 100%;
  padding: 12px;
  border-radius: var(--radius-md);
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-weight: 800;
  font-size: 0.9rem;
  cursor: pointer;
  margin-top: 8px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;

  &.center {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

.section-subtitle {
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--text-dim);
  letter-spacing: 0.08em;
}

.section-title {
  font-size: 1.8rem;
  font-weight: 900;
}

.store-filter-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pill-content {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.pill-btn {
  padding: 8px 16px;
  border-radius: 99px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &.active {
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
  }
  &.pill-a.active { background: rgba(6, 182, 212, 0.2); color: #06b6d4; border-color: rgba(6, 182, 212, 0.4); }
  &.pill-b.active { background: rgba(168, 85, 247, 0.2); color: #c084fc; border-color: rgba(168, 85, 247, 0.4); }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  align-items: stretch;
}

.product-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.p-store-tag {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
}

.p-a { background: rgba(6, 182, 212, 0.15); color: #06b6d4; }
.p-b { background: rgba(168, 85, 247, 0.15); color: #c084fc; }

.p-stock-tag {
  font-size: 0.72rem;
  font-weight: 700;
}

.s-ok { color: #10b981; }
.s-low { color: #ef4444; }

.product-img-box {
  position: relative;
  width: 100%;
  height: 180px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: rgba(0, 0, 0, 0.2);
}

.p-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.p-smart-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(13, 19, 33, 0.85);
  backdrop-filter: blur(8px);
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(168, 85, 247, 0.4);
  font-size: 0.7rem;
  color: #c084fc;
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
}

.product-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.p-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 48px;
  gap: 8px;
}

.p-name {
  font-size: 1.02rem;
  font-weight: 800;
  line-height: 1.25;
}

/* Connections Section: Admin Profiles */
.connections-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-desc {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.admin-profiles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.admin-profile-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  }

  &.card-super {
    border-left: 4px solid var(--system-a-color);
  }
  &.card-admin {
    border-left: 4px solid #c084fc;
  }
}

.adm-card-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.adm-avatar-circle {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.av-super {
    background: var(--system-a-gradient);
    box-shadow: 0 0 16px rgba(6, 182, 212, 0.4);
  }
  &.av-admin {
    background: linear-gradient(135deg, #c084fc, #8b5cf6);
    box-shadow: 0 0 16px rgba(192, 132, 252, 0.4);
  }
}

.adm-avatar-img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(6, 182, 212, 0.5);
  flex-shrink: 0;
}

.adm-header-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.adm-role-chip {
  font-size: 0.68rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 99px;
  width: fit-content;

  &.chip-super {
    background: rgba(6, 182, 212, 0.15);
    color: #06b6d4;
    border: 1px solid rgba(6, 182, 212, 0.3);
  }
  &.chip-admin {
    background: rgba(192, 132, 252, 0.15);
    color: #c084fc;
    border: 1px solid rgba(192, 132, 252, 0.3);
  }
}

.adm-name {
  font-size: 1.05rem;
  font-weight: 800;
}

.adm-email {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.adm-card-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--bg-input);
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

.adm-detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;

  .lbl { color: var(--text-muted); }
  .val { font-weight: 700; &.cyan { color: #06b6d4; } }
  .location-val { max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
}

.p-price {
  font-size: 1.15rem;
  font-weight: 900;
  color: #06b6d4;
  font-family: var(--font-mono);
}

.p-code {
  font-size: 0.72rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

.p-specs-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  min-height: 26px;
  align-items: center;
}

.spec-chip {
  font-size: 0.7rem;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--text-muted);
}

.product-card-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
}

.p-rating-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.p-rating {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 700;
}

.btn-order-prescription {
  width: 100%;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  background: linear-gradient(135deg, #06b6d4 0%, #10b981 100%);
  border: none;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(6, 182, 212, 0.35);
  transition: all 0.25s cubic-bezier(0.25, 1, 0.5, 1);
}

.btn-order-prescription:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(6, 182, 212, 0.55);
  background: linear-gradient(135deg, #0891b2 0%, #059669 100%);
}

.btn-order-prescription:active {
  transform: translateY(0);
}

.customizer-section, .stores-section {
  padding: 20px 0;
}

.customizer-container {
  padding: 28px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.customizer-intro {
  h2 { font-size: 1.8rem; font-weight: 900; }
  p { font-size: 0.9rem; color: var(--text-muted); }
}

.stores-grid {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.store-location-card {
  width: 100%;
  max-width: 680px;
  padding: 28px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-a { border-left: 4px solid var(--system-a-color); }
.card-b { border-left: 4px solid var(--system-b-color); }

.s-card-top {
  display: flex;
  align-items: center;
  gap: 12px;

  .s-icon { font-size: 1.5rem; }
  h3 { font-size: 1.15rem; font-weight: 800; }
}

.s-address {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.s-features-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--text-dim);
}

.btn-visit-store {
  padding: 12px;
  border-radius: var(--radius-md);
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-weight: 800;
  font-size: 0.88rem;
  cursor: pointer;
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.store-b-btn {
  background: var(--system-b-gradient);
}

/* --- Animated Public Footer Area --- */
.new_footer_area {
  margin-top: 48px;
  background: #0d1321;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--border-color);
}

.new_footer_top {
  padding: 50px 30px 225px;
  position: relative;
  overflow-x: hidden;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.8fr 0.9fr 1.1fr 1.1fr;
  gap: 28px;
}

/* Telegram QR Code Image Container */
.footer-qr-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(6, 182, 212, 0.3);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;
  width: fit-content;
}

.qr-img-wrapper {
  position: relative;
  width: 150px;
  height: 150px;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  padding: 6px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-qr-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
}

.qr-info-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
  text-align: center;
}

.brand-logo-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.company-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 20px;
}

.social-title {
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.social-list {
  display: flex;
  gap: 12px;
  padding: 0;
  list-style: none;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  transition: all 0.3s ease;
}

.social-icon:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
  color: #ffffff;
}

.social-icon.facebook:hover  { background: #3b5998; border-color: #3b5998; }
.social-icon.instagram:hover { background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); border-color: #e6683c; }
.social-icon.telegram:hover  { background: #0088cc; border-color: #0088cc; }
.social-icon.github:hover    { background: #333333; border-color: #333333; }

.f-title {
  margin-top: 10px;
  margin-bottom: 20px;
  color: #ffffff;
  font-size: 1.15rem;
  font-weight: 800;
  position: relative;
  padding-bottom: 10px;
}

.f-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 36px;
  height: 3px;
  background: #06b6d4;
  border-radius: 5px;
}

.f_list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.f_list li a {
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 600;
  transition: all 0.25s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.f_list li a:hover {
  color: #06b6d4;
  transform: translateX(4px);
}

.footer_bottom {
  border-top: 1px solid var(--border-color);
  padding: 18px 0;
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
}

.footer_bottom p {
  color: var(--text-muted);
  font-size: 0.84rem;
  margin: 0;
}

/* --- Animations (City Skyline, Volks Car, Cyclist) --- */
.new_footer_top .footer_bg {
  position: absolute;
  bottom: 0;
  left: 0;
  background: url("https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEigB8iI5tb8WSVBuVUGc9UjjB8O0708X7Fdic_4O1LT4CmLHoiwhanLXiRhe82yw0R7LgACQ2IhZaTY0hhmGi0gYp_Ynb49CVzfmXtYHUVKgXXpWvJ_oYT8cB4vzsnJLe3iCwuzj-w6PeYq_JaHmy_CoGoa6nw0FBo-2xLdOPvsLTh_fmYH2xhkaZ-OGQ/s16000/footer_bg.png") no-repeat scroll center 0;
  width: 100%;
  height: 266px;
  pointer-events: none;
}

.new_footer_top .footer_bg .footer_bg_one {
  background: url("https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEia0PYPxwT5ifToyP3SNZeQWfJEWrUENYA5IXM6sN5vLwAKvaJS1pQVu8mOFFUa_ET4JuHNTFAxKURFerJYHDUWXLXl1vDofYXuij45JZelYOjEFoCOn7E6Vxu0fwV7ACPzArcno1rYuVxGB7JY6G7__e4_KZW4lTYIaHSLVaVLzklZBLZnQw047oq5-Q/s16000/volks.gif") no-repeat center center;
  width: 330px;
  height: 105px;
  background-size: 100%;
  position: absolute;
  bottom: 0;
  left: 30%;
  animation: myfirst 19s linear infinite;
}

.new_footer_top .footer_bg .footer_bg_two {
  background: url("https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyLGwEUVwPK6Vi8xXMymsc-ZXVwLWyXhogZxbcXQYSY55REw_0D4VTQnsVzCrL7nsyjd0P7RVOI5NKJbQ75koZIalD8mqbMquP20fL3DxsWngKkOLOzoOf9sMuxlbyfkIBTsDw5WFUj-YJiI50yzgVjF8cZPHhEjkOP_PRTQXDHEq8AyWpBiJdN9SfQA/s16000/cyclist.gif") no-repeat center center;
  width: 88px;
  height: 100px;
  background-size: 100%;
  bottom: 0;
  left: 38%;
  position: absolute;
  animation: myfirst 25s linear infinite;
}

@keyframes myfirst {
  0%   { left: -25%; }
  100% { left: 100%; }
}

@media (max-width: 1200px) {
  .hero-content { grid-template-columns: 1fr; }
  .stores-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr 1fr; }
}

@media (max-width: 768px) {
  .public-header { padding: 12px 16px; }
  .public-nav { display: none; }
  .hero-title { font-size: 2.2rem; }
  .section-header { flex-direction: column; align-items: flex-start; gap: 12px; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 640px) {
  .footer-grid { grid-template-columns: 1fr; }
  .new_footer_top { padding-bottom: 180px; }
}
</style>
