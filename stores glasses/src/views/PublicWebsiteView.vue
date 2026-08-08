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
          <button class="nav-link" :class="{ active: selectedCategory === 'ALL' }" @click="scrollToSection('catalog')">
            Catalog
          </button>
          <button class="nav-link" :class="{ active: selectedCategory === 'A' }" @click="filterStore('A')">
            👑 System A Luxury
          </button>
          <button class="nav-link" :class="{ active: selectedCategory === 'B' }" @click="filterStore('B')">
            🛡️ System B Smart AR
          </button>
          <button class="nav-link" @click="scrollToSection('customizer')">
            Virtual Configurator
          </button>
          <button class="nav-link" @click="scrollToSection('stores')">
            Store Locations
          </button>
        </nav>

        <!-- Right Side Header Controls -->
        <div class="header-right-controls">
          <!-- Database Sync Badge -->
          <button class="sync-badge" @click="handleSync" title="Sync live database records">
            <span class="pulse-dot"></span>
            <span>Sync DB</span>
          </button>

          <!-- Theme Toggle -->
          <button class="theme-btn" @click="toggleTheme" :title="`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`">
            <Icon :name="theme === 'dark' ? 'sun' : 'moon'" size="20" />
          </button>

          <!-- Top-Right Login Button -->
          <button class="btn-login-header" @click="$emit('open-login-modal')">
            <Icon name="user" size="18" />
            <span>Login</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-text-col">
          <span class="hero-pill">
            <span class="sparkle">✨</span>
            <span>NEXT-GEN OPTICS & BESPOKE CRAFTSMANSHIP</span>
          </span>

          <h1 class="hero-title">
            Precision Optics Meets <span class="title-gradient">Bespoke Luxury</span> & Smart AR Eyewear
          </h1>

          <p class="hero-description">
            Discover handcrafted Japanese Titanium, aerospace-grade Acetate, and CyberPulse Smart AR Audio frames. Engineered for crystal-clear clarity and ultimate ergonomic luxury.
          </p>

          <div class="hero-cta-group">
            <button class="btn-hero-primary" @click="scrollToSection('catalog')">
              <Icon name="shopping-bag" size="20" />
              <span>Explore Collection</span>
            </button>

            <button class="btn-hero-secondary" @click="scrollToSection('customizer')">
              <Icon name="sliders" size="20" />
              <span>Virtual Customizer</span>
            </button>
          </div>

          <!-- Feature Bullets -->
          <div class="hero-features">
            <div class="feat-item">
              <Icon name="check" size="16" color="#06b6d4" />
              <span>HD Prescription Lenses</span>
            </div>
            <div class="feat-item">
              <Icon name="check" size="16" color="#10b981" />
              <span>BlueLight CyberShield™</span>
            </div>
            <div class="feat-item">
              <Icon name="check" size="16" color="#a855f7" />
              <span>2-Year Global Warranty</span>
            </div>
          </div>
        </div>

        <!-- Hero Visual Card Showcase -->
        <div class="hero-visual-col">
          <div class="glass-panel hero-product-card">
            <div class="card-tag-row">
              <span class="tag-system-a">👑 System A Luxury</span>
              <span class="tag-price">$495</span>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80" 
              class="hero-card-img" 
              alt="Bespoke Titanium" 
            />
            <div class="card-footer-info">
              <h3>Aura Titan Minimalist</h3>
              <p>Executive Rimless Japanese Titanium Frame (14g)</p>
              <button class="btn-order-now" @click="$emit('open-order-modal')">
                <span>Order Prescription</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Catalog Section -->
    <section id="catalog" class="catalog-section">
      <div class="section-header">
        <div>
          <span class="section-subtitle">EYEWEAR CATALOG</span>
          <h2 class="section-title">Explore Featured Collections</h2>
        </div>

        <!-- System Store Filters -->
        <div class="store-filter-pills">
          <button 
            class="pill-btn" 
            :class="{ active: selectedCategory === 'ALL' }" 
            @click="selectedCategory = 'ALL'"
          >
            All Eyewear ({{ frames.length }})
          </button>
          <button 
            class="pill-btn pill-a" 
            :class="{ active: selectedCategory === 'A' }" 
            @click="selectedCategory = 'A'"
          >
            👑 System A Luxury ({{ systemAFramesCount }})
          </button>
          <button 
            class="pill-btn pill-b" 
            :class="{ active: selectedCategory === 'B' }" 
            @click="selectedCategory = 'B'"
          >
            🛡️ System B Smart AR ({{ systemBFramesCount }})
          </button>
        </div>
      </div>

      <!-- Product Cards Grid -->
      <div class="products-grid">
        <div 
          v-for="frame in displayFrames" 
          :key="frame.id" 
          class="glass-panel product-card"
        >
          <div class="product-header">
            <span class="p-store-tag" :class="frame.store === 'A' ? 'p-a' : 'p-b'">
              System {{ frame.store }}
            </span>
            <span class="p-stock-tag" :class="frame.stock <= frame.minStockAlert ? 's-low' : 's-ok'">
              {{ frame.stock <= frame.minStockAlert ? `Low Stock (${frame.stock})` : `In Stock (${frame.stock})` }}
            </span>
          </div>

          <div class="product-img-box">
            <img :src="frame.imageUrl" :alt="frame.name" class="p-img" />
            <div v-if="frame.smartTechEnabled" class="p-smart-badge">
              <Icon name="cpu" size="14" color="#a855f7" />
              <span>Smart AR</span>
            </div>
          </div>

          <div class="product-body">
            <div class="p-title-row">
              <h3 class="p-name">{{ frame.name }}</h3>
              <span class="p-price">${{ frame.price }}</span>
            </div>
            <span class="p-code">{{ frame.code }}</span>

            <div class="p-specs-tags">
              <span class="spec-chip">{{ frame.material }}</span>
              <span class="spec-chip">{{ frame.rim }}</span>
              <span class="spec-chip">{{ frame.weightGrams }}g</span>
            </div>

            <div class="product-card-footer">
              <span class="p-rating">★ {{ frame.rating }} ({{ frame.salesCount }} sold)</span>
              <button class="btn-buy-now" @click="$emit('open-order-modal')">
                <Icon name="plus" size="16" />
                <span>Order Prescription</span>
              </button>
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
      <div class="section-header center">
        <span class="section-subtitle">VISIT OUR STORES</span>
        <h2 class="section-title">Flagship Stores & Service Hubs</h2>
      </div>

      <div class="stores-grid">
        <div class="glass-panel store-location-card card-a">
          <div class="s-card-top">
            <span class="s-icon">👑</span>
            <h3>System A Flagship Luxury Boutique</h3>
          </div>
          <p class="s-address">1088 Visioncraft Boulevard, Fifth Avenue, NY</p>
          <div class="s-features-list">
            <span>• Bespoke Titanium & Wood Optics</span>
            <span>• On-Site Doctor Optometrist Exam</span>
            <span>• 1-on-1 Luxury Fitting Suite</span>
          </div>
          <button class="btn-visit-store" @click="filterStore('A')">
            <span>Explore System A Collection</span>
          </button>
        </div>

        <div class="glass-panel store-location-card card-b">
          <div class="s-card-top">
            <span class="s-icon">🛡️</span>
            <h3>System B Express & Smart Eyewear Hub</h3>
          </div>
          <p class="s-address">402 CyberPulse Tech Corridor, San Francisco, CA</p>
          <div class="s-features-list">
            <span>• CyberPulse AR Smart Audio Eyewear</span>
            <span>• 1-Hour Rapid Prescription Edging</span>
            <span>• BlueShield Computer Optics Test</span>
          </div>
          <button class="btn-visit-store store-b-btn" @click="filterStore('B')">
            <span>Explore System B Collection</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="public-footer glass-panel">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="logo-icon-box">
            <Icon name="glasses" size="24" color="#06b6d4" />
          </div>
          <div>
            <h3>VisionCraft & OptiCare</h3>
            <p>© 2026 Enterprise Optics Systems. All rights reserved.</p>
          </div>
        </div>

        <div class="footer-links">
          <button class="footer-link" @click="scrollToSection('catalog')">Catalog</button>
          <button class="footer-link" @click="scrollToSection('customizer')">Virtual Configurator</button>
          <button class="footer-link" @click="scrollToSection('stores')">Store Locations</button>
          <button class="footer-link admin-link" @click="$emit('open-login-modal')">
            🔐 Admin Portal Sign In
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGlassesSystem } from '../composables/useGlassesSystem';
import { useRouter } from '../router';
import Icon from '../components/common/Icon.vue';
import FrameConfigurator from '../components/frames/FrameConfigurator.vue';

defineEmits(['open-order-modal', 'open-login-modal']);

const { 
  frames, 
  theme, 
  toggleTheme, 
  currentUser, 
  fetchBackendData, 
  showToast 
} = useGlassesSystem();
const { navigateTo } = useRouter();

const selectedCategory = ref<'ALL' | 'A' | 'B'>('ALL');

const systemAFramesCount = computed(() => frames.value.filter(f => f.store === 'A').length);
const systemBFramesCount = computed(() => frames.value.filter(f => f.store === 'B').length);

const displayFrames = computed(() => {
  if (selectedCategory.value === 'ALL') return frames.value;
  return frames.value.filter(f => f.store === selectedCategory.value);
});

const filterStore = (store: 'A' | 'B') => {
  selectedCategory.value = store;
  scrollToSection('catalog');
};

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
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
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 700;
  padding: 8px 14px;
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
  padding: 32px 0;
}

.hero-content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 40px;
  align-items: center;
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
}

.product-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 14px;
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
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
}
.p-a { background: rgba(6, 182, 212, 0.15); color: #06b6d4; }
.p-b { background: rgba(168, 85, 247, 0.15); color: #c084fc; }

.p-stock-tag {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
}
.s-ok { background: rgba(16, 185, 129, 0.15); color: #10b981; }
.s-low { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

.product-img-box {
  position: relative;
  width: 100%;
  height: 160px;
  border-radius: var(--radius-md);
  overflow: hidden;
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
  padding: 4px 8px;
  border-radius: 6px;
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
}

.p-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.p-name { font-size: 1rem; font-weight: 800; }
.p-price { font-size: 1.1rem; font-weight: 900; color: #06b6d4; }
.p-code { font-size: 0.75rem; color: var(--text-dim); font-family: var(--font-mono); }

.p-specs-tags {
  display: flex;
  gap: 6px;
}

.spec-chip {
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.product-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--border-color);
}

.p-rating { font-size: 0.78rem; font-weight: 700; color: #fbbf24; }

.btn-buy-now {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  background: var(--system-a-gradient);
  border: none;
  color: #fff;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
}

.customizer-section {
  margin: 32px 0;
}

.customizer-container {
  padding: 32px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.customizer-intro {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;

  h2 { font-size: 1.8rem; font-weight: 900; margin-top: 4px; }
  p { font-size: 0.9rem; color: var(--text-muted); margin-top: 6px; }
}

.stores-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.store-location-card {
  padding: 28px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.card-a { border-color: rgba(6, 182, 212, 0.3); }
.card-b { border-color: rgba(168, 85, 247, 0.3); }

.s-card-top {
  display: flex;
  align-items: center;
  gap: 10px;

  h3 { font-size: 1.15rem; font-weight: 800; }
}

.s-icon { font-size: 1.3rem; }

.s-address { font-size: 0.88rem; color: var(--text-muted); }

.s-features-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--text-dim);
}

.btn-visit-store {
  padding: 10px 16px;
  border-radius: var(--radius-md);
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.4);
  color: #06b6d4;
  font-weight: 800;
  font-size: 0.85rem;
  cursor: pointer;
  margin-top: 8px;

  &.store-b-btn {
    background: rgba(168, 85, 247, 0.15);
    border-color: rgba(168, 85, 247, 0.4);
    color: #c084fc;
  }
}

.public-footer {
  padding: 24px 32px;
  border-radius: var(--radius-lg);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;

  h3 { font-size: 1rem; font-weight: 800; }
  p { font-size: 0.75rem; color: var(--text-dim); }
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

.footer-link {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;

  &:hover { color: #fff; }
  &.admin-link { color: #06b6d4; }
}

@media (max-width: 1024px) {
  .hero-content { grid-template-columns: 1fr; }
  .stores-grid { grid-template-columns: 1fr; }
  .public-nav { display: none; }
}
</style>
