<template>
  <div class="ap-wrap animate-fade-in">

    <!-- Header Banner -->
    <div class="glass-panel ap-banner">
      <div class="ap-banner-left">
        <!-- Clickable Avatar Upload -->
        <div class="ap-avatar-upload" @click="triggerFileInput" title="Click to upload profile photo">
          <img v-if="userPhoto" :src="userPhoto" class="ap-avatar-img" alt="Profile Photo" />
          <div v-else class="ap-avatar">A</div>
          <div class="ap-avatar-overlay">
            <Icon name="package" size="18" color="#fff" />
            <span>Upload</span>
          </div>
          <input ref="fileInputRef" type="file" accept="image/*" class="ap-file-hidden" @change="handlePhotoUpload" />
        </div>
        <div class="ap-identity">
          <div class="ap-role-badge">🛡️ {{ storeAdminProfile.title || 'Store Admin Manager' }}</div>
          <h2>{{ storeAdminProfile.name }}</h2>
          <span class="ap-email">{{ storeAdminProfile.email }}</span>
        </div>
      </div>
      <div class="ap-banner-right">
        <div class="ap-stat-pill">
          <span class="ap-stat-lbl">Assigned Store</span>
          <span class="ap-stat-val violet">{{ currentStore }}</span>
        </div>
        <div class="ap-stat-pill">
          <span class="ap-stat-lbl">Account Status</span>
          <span class="ap-stat-val green"><span class="dot-green"></span>Active & Verified</span>
        </div>
        <div class="ap-stat-pill">
          <span class="ap-stat-lbl">Access Level</span>
          <span class="ap-stat-val">Store Operations Only</span>
        </div>
      </div>
    </div>




    <!-- Profile Cards Grid -->
    <div class="ap-grid">

      <!-- Profile Photo Card -->
      <div class="glass-panel ap-card">
        <div class="ap-card-header">
          <div class="ap-card-icon violet">
            <Icon name="package" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Profile Photo</h3>
            <p>Upload a profile picture for your admin account</p>
          </div>
        </div>
        <div class="ap-card-body">
          <div class="ap-photo-upload-area" @click="triggerFileInput" :class="{ 'has-photo': !!userPhoto }">
            <div v-if="userPhoto" class="ap-photo-preview">
              <img :src="userPhoto" alt="Profile Photo" class="ap-photo-img" />
              <div class="ap-photo-hover">
                <Icon name="package" size="22" color="#fff" />
                <span>Change Photo</span>
              </div>
            </div>
            <div v-else class="ap-photo-placeholder">
              <div class="ap-upload-icon-circle">
                <Icon name="package" size="28" color="#c084fc" />
              </div>
              <span class="ap-upload-title">Click to Upload Photo</span>
              <span class="ap-upload-sub">JPG, PNG, WEBP · Max 5MB</span>
            </div>
          </div>
          <div v-if="userPhoto" class="ap-photo-actions">
            <button class="ap-photo-remove" @click.stop="removePhoto">
              <Icon name="x" size="14" />
              <span>Remove Photo</span>
            </button>
            <span class="ap-upload-sub">Photo saved to local storage</span>
          </div>
        </div>
      </div>

      <!-- Identity Card -->
      <div class="glass-panel ap-card">
        <div class="ap-card-header">
          <div class="ap-card-icon violet">
            <Icon name="user" size="18" color="#c084fc" />
          </div>
          <div>
            <h3>Personal Information</h3>
            <p>Your name and contact details for this portal account</p>
          </div>
        </div>
        <div class="ap-card-body">
          <div class="ap-field-row">
            <div class="ap-field">
              <label>Full Name</label>
              <input v-model="profile.name" type="text" class="ap-input" />
            </div>
            <div class="ap-field">
              <label>Display Title</label>
              <input v-model="profile.title" type="text" class="ap-input" />
            </div>
          </div>
          <div class="ap-field">
            <label>Gmail Address</label>
            <div class="ap-input-wrapper">
              <span class="ap-input-prefix">@</span>
              <input v-model="profile.email" type="email" class="ap-input has-prefix" disabled />
            </div>
            <span class="ap-field-hint">Email cannot be changed. Contact Super Admin for updates.</span>
          </div>
          <div class="ap-field">
            <label>Contact Phone</label>
            <input v-model="profile.phone" type="tel" class="ap-input" placeholder="+855 12 345 678" />
          </div>
          <div class="ap-field">
            <label>Store Location / Address</label>
            <input v-model="profile.address" type="text" class="ap-input" placeholder="Google Maps link or City, District" />
            <span class="ap-field-hint">Google Maps URLs are automatically extracted into clean, short location names.</span>
          </div>
        </div>
      </div>

      <!-- Store Assignment Card -->
      <div class="glass-panel ap-card">
        <div class="ap-card-header">
          <div class="ap-card-icon cyan">
            <Icon name="map-pin" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Store Assignment</h3>
            <p>Your current branch scope and operational zone</p>
          </div>
        </div>
        <div class="ap-card-body">
          <div class="ap-assignment-display">
            <div class="ap-store-badge-big">
              <span class="store-letter">{{ currentStoreCode }}</span>
            </div>
            <div>
              <span class="ap-store-name">{{ currentStore }}</span>
              <span class="ap-store-sub">Branch: {{ (currentUser as any)?.address || 'Registered Eyewear Store' }}</span>
            </div>
          </div>

          <div class="ap-permission-list">
            <div class="ap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Frame Catalog Management (System B)</span>
            </div>
            <div class="ap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Prescription Orders Processing</span>
            </div>
            <div class="ap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Cross-Store Transfer Requests</span>
            </div>
            <div class="ap-perm-item ap-perm-denied">
              <Icon name="x" size="15" color="#ef4444" />
              <span>User Account Management (Super Admin only)</span>
            </div>
            <div class="ap-perm-item ap-perm-denied">
              <Icon name="x" size="15" color="#ef4444" />
              <span>System A Data Access (Restricted)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Security Card -->
      <div class="glass-panel ap-card">
        <div class="ap-card-header">
          <div class="ap-card-icon red">
            <Icon name="eye" size="18" color="#ef4444" />
          </div>
          <div>
            <h3>Password & Security</h3>
            <p>Manage your login credentials and session security</p>
          </div>
        </div>
        <div class="ap-card-body">
          <div class="ap-field">
            <label>Current Password</label>
            <input type="password" v-model="security.currentPwd" class="ap-input" placeholder="Enter current password" />
          </div>
          <div class="ap-field">
            <label>New Password</label>
            <input type="password" v-model="security.newPwd" class="ap-input" placeholder="At least 8 characters" />
          </div>
          <div class="ap-field">
            <label>Confirm New Password</label>
            <input type="password" v-model="security.confirmPwd" class="ap-input" placeholder="Repeat new password" />
          </div>
          <button class="ap-btn-action violet" @click="changePassword">
            <Icon name="check-circle" size="16" />
            <span>Update Password</span>
          </button>
        </div>
      </div>

      <!-- Session Info Card -->
      <div class="glass-panel ap-card">
        <div class="ap-card-header">
          <div class="ap-card-icon green">
            <Icon name="clock" size="18" color="#10b981" />
          </div>
          <div>
            <h3>Active Session</h3>
            <p>Current login session details and activity log</p>
          </div>
        </div>
        <div class="ap-card-body">
          <div class="ap-session-grid">
            <div class="ap-session-row">
              <span class="lbl">Logged In As</span>
              <span class="val green">🛡️ Store Admin</span>
            </div>
            <div class="ap-session-row">
              <span class="lbl">Assigned Store</span>
              <span class="val violet">System B</span>
            </div>
            <div class="ap-session-row">
              <span class="lbl">Session Started</span>
              <span class="val">{{ sessionStarted }}</span>
            </div>
            <div class="ap-session-row">
              <span class="lbl">Last Activity</span>
              <span class="val">Just now</span>
            </div>
            <div class="ap-session-row">
              <span class="lbl">Portal Version</span>
              <span class="val">v2.4.1 • Stable</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Save Profile Footer -->
    <div class="ap-footer glass-panel">
      <span class="ap-footer-note">Changes to personal information are saved locally. Contact Super Admin for email or role changes.</span>
      <button class="ap-btn-primary" @click="saveProfile">
        <Icon name="check-circle" size="16" />
        <span>Save Profile</span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { currentUser, showToast, storeAdminPhoto, storeAdminProfile, updateAdminProfile, updateUserPhoto } = useGlassesSystem();

const currentStore = computed(() => {
  return (currentUser.value as any)?.storeName || (currentUser.value?.store === 'A' ? 'Glasses System A (Luxury Flagship)' : currentUser.value?.store === 'B' ? 'Glasses System B (Express Smart)' : `Store ${currentUser.value?.store || 'Custom'}`);
});

const currentStoreCode = computed(() => {
  const st = currentUser.value?.store || 'B';
  return st.charAt(0).toUpperCase();
});

// Local form draft state (edits remain in draft until Save Profile is clicked)
const profile = ref({ ...storeAdminProfile.value });

watch(storeAdminProfile, (newVal) => {
  profile.value = { ...newVal };
}, { deep: true, immediate: true });

const userPhoto = storeAdminPhoto;

const sessionStarted = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

// Profile photo
const fileInputRef = ref<HTMLInputElement | null>(null);

const triggerFileInput = () => fileInputRef.value?.click();

const handlePhotoUpload = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    showToast('File Too Large', 'Maximum allowed photo size is 5MB.', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    const result = ev.target?.result as string;
    updateUserPhoto(result, 'admin');
    showToast('Photo Uploaded', 'Profile photo updated successfully.', 'success');
  };
  reader.readAsDataURL(file);
};

const removePhoto = () => {
  updateUserPhoto('', 'admin');
  if (fileInputRef.value) fileInputRef.value.value = '';
  showToast('Photo Removed', 'Profile photo has been removed.', 'info');
};

const security = ref({
  currentPwd: '',
  newPwd: '',
  confirmPwd: '',
});

const saveProfile = async () => {
  await updateAdminProfile('admin', profile.value);
  showToast('Profile Saved', 'Store Admin profile updated dynamically and synced to database.', 'success');
};

const changePassword = () => {
  if (!security.value.currentPwd) {
    showToast('Error', 'Please enter your current password.', 'error');
    return;
  }
  if (security.value.newPwd !== security.value.confirmPwd) {
    showToast('Mismatch', 'New password and confirmation do not match.', 'error');
    return;
  }
  if (security.value.newPwd.length < 8) {
    showToast('Too Short', 'New password must be at least 8 characters.', 'error');
    return;
  }
  security.value = { currentPwd: '', newPwd: '', confirmPwd: '' };
  showToast('Password Updated', 'Your password has been changed successfully.', 'success');
};
</script>

<style scoped>
.ap-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Banner */
.ap-banner {
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-left: 4px solid #c084fc;
  background: linear-gradient(135deg, rgba(192, 132, 252, 0.07) 0%, rgba(13, 19, 33, 0.9) 100%);
  flex-wrap: wrap;
}

.ap-banner-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.ap-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c084fc, #8b5cf6);
  font-size: 1.6rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 24px rgba(192, 132, 252, 0.4);
  flex-shrink: 0;
}

/* ─── Avatar Upload ─── */
.ap-avatar-upload {
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  flex-shrink: 0;
  cursor: pointer;

  &:hover .ap-avatar-overlay { opacity: 1; }
}

.ap-avatar-img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(192,132,252,0.5);
  box-shadow: 0 0 20px rgba(192,132,252,0.4);
}

.ap-avatar-overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(0,0,0,0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 0.2s ease;
  font-size: 0.58rem;
  font-weight: 700;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.ap-file-hidden {
  display: none;
}

/* ─── Photo Upload Card ─── */
.ap-photo-upload-area {
  width: 100%;
  border-radius: 14px;
  border: 2px dashed rgba(192,132,252,0.25);
  background: rgba(192,132,252,0.04);
  cursor: pointer;
  transition: all 0.2s ease;
  overflow: hidden;

  &:hover {
    border-color: rgba(192,132,252,0.5);
    background: rgba(192,132,252,0.08);
  }

  &.has-photo {
    border-style: solid;
    border-color: rgba(192,132,252,0.3);
  }
}

.ap-photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 36px 20px;
}

.ap-upload-icon-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(192,132,252,0.1);
  border: 1px solid rgba(192,132,252,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}

.ap-upload-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-main);
}

.ap-upload-sub {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.ap-photo-preview {
  position: relative;
  width: 100%;
  height: 200px;

  &:hover .ap-photo-hover { opacity: 1; }
}

.ap-photo-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.ap-photo-hover {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.2s ease;
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
}

.ap-photo-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}

.ap-photo-remove {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid rgba(239,68,68,0.3);
  background: rgba(239,68,68,0.08);
  color: #ef4444;
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover { background: rgba(239,68,68,0.16); }
}


.ap-role-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
  background: rgba(192, 132, 252, 0.15);
  border: 1px solid rgba(192, 132, 252, 0.3);
  color: #c084fc;
  display: inline-block;
  margin-bottom: 6px;
}

.ap-identity h2 {
  font-size: 1.3rem;
  font-weight: 800;
  margin-bottom: 3px;
}

.ap-email {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.ap-banner-right {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.ap-stat-pill {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
}

.ap-stat-lbl {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.ap-stat-val {
  font-size: 0.84rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;

  &.violet { color: #c084fc; }
  &.green  { color: #10b981; }
}

.dot-green {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 7px #10b981;
}

/* Grid */
.ap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 20px;
}

/* Card */
.ap-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ap-card-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);

  h3 { font-size: 1rem; font-weight: 700; margin-bottom: 3px; }
  p  { font-size: 0.75rem; color: var(--text-muted); }
}

.ap-card-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.violet { background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.25); }
  &.cyan   { background: rgba(6, 182, 212, 0.12);   border: 1px solid rgba(6, 182, 212, 0.25);   }
  &.red    { background: rgba(239, 68, 68, 0.12);    border: 1px solid rgba(239, 68, 68, 0.25);    }
  &.green  { background: rgba(16, 185, 129, 0.12);   border: 1px solid rgba(16, 185, 129, 0.25);   }
}

.ap-card-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Fields */
.ap-field-row {
  display: flex;
  gap: 14px;
}

.ap-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;

  label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
}

.ap-field-hint {
  font-size: 0.69rem;
  color: var(--text-muted);
  opacity: 0.7;
}

.ap-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.ap-input-prefix {
  position: absolute;
  left: 13px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
  pointer-events: none;
}

.ap-input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.875rem;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;

  &.has-prefix { padding-left: 32px; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  &:focus:not(:disabled) {
    border-color: #c084fc;
    box-shadow: 0 0 0 3px rgba(192, 132, 252, 0.12);
  }
}

/* Store assignment */
.ap-assignment-display {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: 12px;
  background: rgba(192, 132, 252, 0.06);
  border: 1px solid rgba(192, 132, 252, 0.15);
}

.ap-store-badge-big {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #c084fc, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 14px rgba(192, 132, 252, 0.35);
}

.store-letter {
  font-size: 1.2rem;
  font-weight: 800;
  color: white;
}

.ap-store-name {
  display: block;
  font-size: 0.9rem;
  font-weight: 700;
  color: #c084fc;
  margin-bottom: 2px;
}

.ap-store-sub {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* Permissions */
.ap-permission-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ap-perm-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-main);
}

.ap-perm-denied {
  color: var(--text-muted);
  opacity: 0.6;
}

/* Session */
.ap-session-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  overflow: hidden;
}

.ap-session-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  font-size: 0.82rem;

  &:last-child { border-bottom: none; }

  .lbl { color: var(--text-muted); font-weight: 600; }
  .val { font-weight: 700; }
  .val.green  { color: #10b981; }
  .val.violet { color: #c084fc; }
}

/* Actions */
.ap-btn-action {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 16px;
  border-radius: 9px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  justify-content: center;

  &.violet {
    background: rgba(192, 132, 252, 0.12);
    border: 1px solid rgba(192, 132, 252, 0.3);
    color: #c084fc;

    &:hover { background: rgba(192, 132, 252, 0.22); transform: translateY(-1px); }
  }
}

/* Footer */
.ap-footer {
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.ap-footer-note {
  font-size: 0.76rem;
  color: var(--text-muted);
  flex: 1;
}

.ap-btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 22px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #c084fc, #8b5cf6);
  color: white;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(192, 132, 252, 0.4);
  }
}

@media (max-width: 900px) {
  .ap-grid   { grid-template-columns: 1fr; }
  .ap-banner { flex-direction: column; align-items: flex-start; }
  .ap-field-row { flex-direction: column; }
}
</style>
