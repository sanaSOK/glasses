<template>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    :width="size || 20" 
    :height="size || 20" 
    viewBox="0 0 24 24" 
    fill="none" 
    :stroke="color || 'currentColor'" 
    :stroke-width="strokeWidth || 2" 
    stroke-linecap="round" 
    stroke-linejoin="round" 
    :class="customClass"
  >
    <!-- Glasses / Eyewear -->
    <g v-if="name === 'glasses'">
      <circle cx="6" cy="15" r="4"/>
      <circle cx="18" cy="15" r="4"/>
      <line x1="10" y1="15" x2="14" y2="15"/>
      <path d="M4 11l-2-6h3"/>
      <path d="M20 11l2-6h-3"/>
    </g>

    <!-- Eye / Prescription -->
    <g v-else-if="name === 'eye'">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/>
      <circle cx="12" cy="12" r="3"/>
    </g>

    <!-- Clipboard / Prescription (Matching User Reference Image) -->
    <g v-else-if="name === 'clipboard' || name === 'prescription' || name === 'file-text'">
      <rect x="4" y="4" width="16" height="18" rx="2" ry="2" stroke-width="2" fill="none" />
      <path d="M9 4V2.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V4" stroke-width="2" fill="none" />
      <line x1="8" y1="9.5" x2="16" y2="9.5" stroke-width="2.2" stroke-linecap="round" />
      <line x1="8" y1="13.5" x2="16" y2="13.5" stroke-width="2.2" stroke-linecap="round" />
      <line x1="8" y1="17.5" x2="16" y2="17.5" stroke-width="2.2" stroke-linecap="round" />
    </g>

    <!-- Eye Off / Hide Password -->
    <g v-else-if="name === 'eye-off'">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-10-7-10-7a19.16 19.16 0 0 1 4.54-5.56M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 7 10 7a19.5 19.5 0 0 1-2.58 3.93"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </g>

    <!-- Map Pin Circle (Store Location Icon from User Image) -->
    <g v-else-if="name === 'map-pin-circle'">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.6" fill="none"/>
      <path d="M12 7c-1.8 0-3.2 1.4-3.2 3.2 0 2.5 3.2 6.3 3.2 6.3s3.2-3.8 3.2-6.3C15.2 8.4 13.8 7 12 7z" fill="currentColor"/>
      <circle cx="12" cy="10.2" r="1.1" fill="none" stroke="var(--bg-main, #0d1321)" stroke-width="1.2"/>
    </g>

    <!-- Map Pin / Location -->
    <g v-else-if="name === 'map-pin'">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </g>

    <!-- Layers / Dual System -->
    <g v-else-if="name === 'layers'">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </g>

    <!-- Refresh / Transfer -->
    <g v-else-if="name === 'refresh-cw'">
      <polyline points="23 4 23 10 17 10"/>
      <polyline points="1 20 1 14 7 14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </g>

    <!-- Arrow Right Left / Stock Transfer (Matching User Reference Image) -->
    <g v-else-if="name === 'arrow-left-right' || name === 'transfer'">
      <path d="M15 4l6 6-6 6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="9" y1="10" x2="21" y2="10" stroke-width="2.5" stroke-linecap="round" />
      <path d="M9 20l-6-6 6-6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="15" y1="14" x2="3" y2="14" stroke-width="2.5" stroke-linecap="round" />
    </g>

    <!-- Plus / Add -->
    <g v-else-if="name === 'plus'">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </g>

    <!-- Search -->
    <g v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </g>

    <!-- Filter -->
    <g v-else-if="name === 'filter'">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
    </g>

    <!-- Shopping Bag / Catalog -->
    <g v-else-if="name === 'shopping-bag'">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </g>

    <!-- Shopping Cart with Checkmark (Matching User Reference Image) -->
    <g v-else-if="name === 'shopping-cart' || name === 'cart'">
      <path d="M1 2h3l2.4 12.5a2 2 0 0 0 2 1.5h10.6a2 2 0 0 0 2-1.5L23 6H5.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M9.5 10.5l2 2 4.5-4.5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="9" cy="20.5" r="1.8" stroke-width="2" fill="none" />
      <circle cx="18" cy="20.5" r="1.8" stroke-width="2" fill="none" />
    </g>

    <!-- Trending Up / Analytics -->
    <g v-else-if="name === 'trending-up'">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </g>

    <!-- User / Profile Circle (Matching User Reference Image) -->
    <g v-else-if="name === 'user' || name === 'user-circle'">
      <circle cx="12" cy="12" r="10" stroke-width="2" />
      <circle cx="12" cy="9.5" r="3.5" stroke-width="2" />
      <path d="M5.5 18.5a7 7 0 0 1 13 0" stroke-width="2" />
    </g>

    <!-- Users / Customers -->
    <g v-else-if="name === 'users'">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </g>

    <!-- Alert Triangle / Low Stock -->
    <g v-else-if="name === 'alert-triangle'">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </g>

    <!-- Sparkles / Smart AR -->
    <g v-else-if="name === 'sparkles'">
      <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"/>
    </g>

    <!-- Sun / Light mode -->
    <g v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </g>

    <!-- Moon / Dark mode -->
    <g v-else-if="name === 'moon'">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </g>

    <!-- Check Circle -->
    <g v-else-if="name === 'check-circle'">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </g>

    <!-- Clock -->
    <g v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </g>

    <!-- Close / X -->
    <g v-else-if="name === 'x'">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </g>

    <!-- Chevron Down -->
    <g v-else-if="name === 'chevron-down'">
      <polyline points="6 9 12 15 18 9"/>
    </g>

    <!-- Dollar Sign / Revenue -->
    <g v-else-if="name === 'dollar-sign'">
      <line x1="12" y1="1" x2="12" y2="23"/>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </g>

    <!-- Cpu / Smart Tech -->
    <g v-else-if="name === 'cpu'">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/>
      <line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/>
      <line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/>
      <line x1="20" y1="15" x2="23" y2="15"/>
      <line x1="1" y1="9" x2="4" y2="9"/>
      <line x1="1" y1="15" x2="4" y2="15"/>
    </g>

    <!-- Package / Box -->
    <g v-else-if="name === 'package'">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </g>

    <!-- Sliders / Configurator -->
    <g v-else-if="name === 'sliders'">
      <line x1="4" y1="21" x2="4" y2="14"/>
      <line x1="4" y1="10" x2="4" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12" y2="3"/>
      <line x1="20" y1="21" x2="20" y2="16"/>
      <line x1="20" y1="12" x2="20" y2="3"/>
      <line x1="1" y1="14" x2="7" y2="14"/>
      <line x1="9" y1="8" x2="15" y2="8"/>
      <line x1="17" y1="16" x2="23" y2="16"/>
    </g>

    <!-- Sign Out / Log Out (Circular Arc with Right Arrow matching user reference) -->
    <g v-else-if="name === 'log-out' || name === 'sign-out'">
      <path d="M12 3a9 9 0 1 0 0 18" stroke-width="2.4" />
      <polyline points="15 16 19 12 15 8" stroke-width="2.4" />
      <line x1="8" y1="12" x2="19" y2="12" stroke-width="2.4" />
    </g>

    <!-- Users / Group -->
    <g v-else-if="name === 'users'">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </g>

    <!-- Bell / Notification -->
    <g v-else-if="name === 'bell'">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </g>

    <!-- Settings / Gear (8-tooth rounded cog matching user reference) -->
    <g v-else-if="name === 'settings' || name === 'cog'">
      <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5z" stroke-width="1.8"/>
      <path stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
        d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.58 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65z"/>
    </g>

    <!-- Fallback icon -->
    <g v-else>
      <circle cx="12" cy="12" r="9"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{
  name: string;
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  customClass?: string;
}>();
</script>
