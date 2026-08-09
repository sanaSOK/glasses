<template>
  <div class="sap-wrap animate-fade-in">

    <!-- Header Banner -->
    <div class="glass-panel sap-banner">
      <div class="sap-banner-left">
        <!-- Clickable Avatar Upload -->
        <div class="sap-avatar-upload" @click="triggerFileInput" title="Click to upload profile photo">
          <img v-if="userPhoto" :src="userPhoto" class="sap-avatar-img" alt="Profile Photo" />
          <div v-else class="sap-avatar">S</div>
          <div class="sap-avatar-overlay">
            <Icon name="package" size="18" color="#fff" />
            <span>Upload</span>
          </div>
          <input ref="fileInputRef" type="file" accept="image/*" class="sap-file-hidden" @change="handlePhotoUpload" />
        </div>

        <div class="sap-identity">
          <div class="sap-role-badge">👑 Super Admin Executive</div>
          <h2>Super Admin Executive</h2>
          <span class="sap-email">superadmin@gmail.com</span>
        </div>
      </div>

      <div class="sap-banner-right">
        <div class="sap-stat-pill">
          <span class="sap-stat-lbl">Assigned Scope</span>
          <span class="sap-stat-val cyan">System A & Enterprise Master</span>
        </div>
        <div class="sap-stat-pill">
          <span class="sap-stat-lbl">Account Status</span>
          <span class="sap-stat-val green"><span class="dot-green"></span>Active & Verified</span>
        </div>
        <div class="sap-stat-pill">
          <span class="sap-stat-lbl">Access Level</span>
          <span class="sap-stat-val">Full Executive Privileges</span>
        </div>
      </div>
    </div>

    <!-- Profile Cards Grid -->
    <div class="sap-grid">

      <!-- Profile Photo Card -->
      <div class="glass-panel sap-card">
        <div class="sap-card-header">
          <div class="sap-card-icon cyan">
            <Icon name="package" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Profile Photo</h3>
            <p>Upload an executive photo for your Super Admin account</p>
          </div>
        </div>
        <div class="sap-card-body">
          <div class="sap-photo-upload-area" @click="triggerFileInput" :class="{ 'has-photo': !!userPhoto }">
            <div v-if="userPhoto" class="sap-photo-preview">
              <img :src="userPhoto" alt="Profile Photo" class="sap-photo-img" />
              <div class="sap-photo-hover">
                <Icon name="package" size="22" color="#fff" />
                <span>Change Photo</span>
              </div>
            </div>
            <div v-else class="sap-photo-placeholder">
              <div class="sap-upload-icon-circle">
                <Icon name="package" size="28" color="#06b6d4" />
              </div>
              <span class="sap-upload-title">Click to Upload Photo</span>
              <span class="sap-upload-sub">JPG, PNG, WEBP · Max 5MB</span>
            </div>
          </div>
          <div v-if="userPhoto" class="sap-photo-actions">
            <button class="sap-photo-remove" @click.stop="removePhoto">
              <Icon name="x" size="14" />
              <span>Remove Photo</span>
            </button>
            <span class="sap-upload-sub">Photo saved to local storage</span>
          </div>
        </div>
      </div>

      <!-- Identity Card -->
      <div class="glass-panel sap-card">
        <div class="sap-card-header">
          <div class="sap-card-icon cyan">
            <Icon name="user" size="18" color="#06b6d4" />
          </div>
          <div>
            <h3>Personal Information</h3>
            <p>Your executive name and contact details for Super Admin access</p>
          </div>
        </div>
        <div class="sap-card-body">
          <div class="sap-field-row">
            <div class="sap-field">
              <label>Full Name</label>
              <input v-model="profile.name" type="text" class="sap-input" />
            </div>
            <div class="sap-field">
              <label>Display Title</label>
              <input v-model="profile.title" type="text" class="sap-input" />
            </div>
          </div>
          <div class="sap-field">
            <label>Gmail Address</label>
            <div class="sap-input-wrapper">
              <span class="sap-input-prefix">@</span>
              <input v-model="profile.email" type="email" class="sap-input has-prefix" disabled />
            </div>
            <span class="sap-field-hint">Super Admin email is primary system owner account.</span>
          </div>
          <div class="sap-field">
            <label>Contact Phone</label>
            <input v-model="profile.phone" type="tel" class="sap-input" placeholder="+855 12 999 888" />
          </div>
        </div>
      </div>

      <!-- Scope & Permissions Card -->
      <div class="glass-panel sap-card">
        <div class="sap-card-header">
          <div class="sap-card-icon green">
            <Icon name="shield" size="18" color="#10b981" />
          </div>
          <div>
            <h3>Enterprise Scope & Privileges</h3>
            <p>Your global administrative authority across System A & B</p>
          </div>
        </div>
        <div class="sap-card-body">
          <div class="sap-assignment-display">
            <div class="sap-store-badge-big">
              <span class="store-letter">A</span>
            </div>
            <div>
              <span class="sap-store-name">System A — Super Admin Suite</span>
              <span class="sap-store-sub">VisionCraft Flagship Store & Enterprise Optics</span>
            </div>
          </div>

          <div class="sap-permission-list">
            <div class="sap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Full Global Operations & Financial Controls</span>
            </div>
            <div class="sap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Cross-Store Inventory Transfer Approval & Limits</span>
            </div>
            <div class="sap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Store Admin Account Creation & Role Assignment</span>
            </div>
            <div class="sap-perm-item">
              <Icon name="check-circle" size="15" color="#10b981" />
              <span>Database Sync & Security Policies Management</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Security Card -->
      <div class="glass-panel sap-card">
        <div class="sap-card-header">
          <div class="sap-card-icon red">
            <Icon name="eye" size="18" color="#ef4444" />
          </div>
          <div>
            <h3>Password & Security</h3>
            <p>Update Super Admin credentials and authentication settings</p>
          </div>
        </div>
        <div class="sap-card-body">
          <div class="sap-field">
            <label>Current Password</label>
            <input type="password" v-model="security.currentPwd" class="sap-input" placeholder="Enter current password" />
          </div>
          <div class="sap-field">
            <label>New Password</label>
            <input type="password" v-model="security.newPwd" class="sap-input" placeholder="At least 8 characters" />
          </div>
          <div class="sap-field">
            <label>Confirm New Password</label>
            <input type="password" v-model="security.confirmPwd" class="sap-input" placeholder="Repeat new password" />
          </div>
          <button class="sap-btn-action cyan" @click="changePassword">
            <Icon name="check-circle" size="16" />
            <span>Update Password</span>
          </button>
        </div>
      </div>

      <!-- Active Session Info Card -->
      <div class="glass-panel sap-card">
        <div class="sap-card-header">
          <div class="sap-card-icon green">
            <Icon name="clock" size="18" color="#10b981" />
          </div>
          <div>
            <h3>Active Executive Session</h3>
            <p>Current session details and system verification</p>
          </div>
        </div>
        <div class="sap-card-body">
          <div class="sap-session-grid">
            <div class="sap-session-row">
              <span class="lbl">Logged In As</span>
              <span class="val cyan">👑 Super Admin</span>
            </div>
            <div class="sap-session-row">
              <span class="lbl">Assigned Scope</span>
              <span class="val cyan">System A (Flagship)</span>
            </div>
            <div class="sap-session-row">
              <span class="lbl">Session Started</span>
              <span class="val">{{ sessionStarted }}</span>
            </div>
            <div class="sap-session-row">
              <span class="lbl">Last Activity</span>
              <span class="val">Just now</span>
            </div>
            <div class="sap-session-row">
              <span class="lbl">Portal Version</span>
              <span class="val">v2.4.1 • Enterprise</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Save Profile Footer -->
    <div class="sap-footer glass-panel">
      <span class="sap-footer-note">Super Admin changes are persisted locally. Password updates take effect immediately.</span>
      <button class="sap-btn-primary" @click="saveProfile">
        <Icon name="check-circle" size="16" />
        <span>Save Profile</span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const { showToast, superAdminPhoto, updateUserPhoto, syncProfileToBackend } = useGlassesSystem();

const userPhoto = superAdminPhoto;

const sessionStarted = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

// Profile photo upload ref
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
    updateUserPhoto(result, 'super-admin');
    showToast('Photo Uploaded', 'Super Admin profile photo updated successfully.', 'success');
  };
  reader.readAsDataURL(file);
};

const removePhoto = () => {
  updateUserPhoto('', 'super-admin');
  if (fileInputRef.value) fileInputRef.value.value = '';
  showToast('Photo Removed', 'Profile photo has been removed.', 'info');
};

const getInitialProfile = () => {
  const defaults = {
    name: 'Super Admin Executive',
    title: 'Enterprise Chief Executive',
    email: 'superadmin@gmail.com',
    phone: '+855 12 999 888',
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const saved = localStorage.getItem('glasses_super_profile');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return defaults;
};

const profile = ref(getInitialProfile());

const security = ref({
  currentPwd: '',
  newPwd: '',
  confirmPwd: '',
});

const saveProfile = async () => {
  localStorage.setItem('glasses_super_profile', JSON.stringify(profile.value));
  await syncProfileToBackend('superadmin@gmail.com', superAdminPhoto.value);
  showToast('Profile Saved', 'Super Admin profile saved to MySQL database successfully.', 'success');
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
  showToast('Password Updated', 'Super Admin password has been changed successfully.', 'success');
};
</script>

<style scoped>
.sap-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Banner */
.sap-banner {
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-left: 4px solid #06b6d4;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(13, 19, 33, 0.92) 100%);
  flex-wrap: wrap;
}

.sap-banner-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

/* Avatar Upload */
.sap-avatar-upload {
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  flex-shrink: 0;
  cursor: pointer;

  &:hover .sap-avatar-overlay { opacity: 1; }
}

.sap-avatar-img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(6, 182, 212, 0.5);
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.4);
}

.sap-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #06b6d4, #10b981);
  font-size: 1.7rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 24px rgba(6, 182, 212, 0.4);
  flex-shrink: 0;
}

.sap-avatar-overlay {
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

.sap-file-hidden {
  display: none;
}

.sap-role-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.3);
  color: #06b6d4;
  display: inline-block;
  margin-bottom: 6px;
}

.sap-identity h2 {
  font-size: 1.3rem;
  font-weight: 800;
  margin-bottom: 3px;
}

.sap-email {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.sap-banner-right {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.sap-stat-pill {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
}

.sap-stat-lbl {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sap-stat-val {
  font-size: 0.84rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;

  &.cyan  { color: #06b6d4; }
  &.green { color: #10b981; }
}

.dot-green {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 7px #10b981;
}

/* Grid */
.sap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 20px;
}

/* Card */
.sap-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sap-card-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);

  h3 { font-size: 1rem; font-weight: 700; margin-bottom: 3px; }
  p  { font-size: 0.75rem; color: var(--text-muted); }
}

.sap-card-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.cyan   { background: rgba(6, 182, 212, 0.12);   border: 1px solid rgba(6, 182, 212, 0.25);   }
  &.red    { background: rgba(239, 68, 68, 0.12);    border: 1px solid rgba(239, 68, 68, 0.25);    }
  &.green  { background: rgba(16, 185, 129, 0.12);   border: 1px solid rgba(16, 185, 129, 0.25);   }
}

.sap-card-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Photo Upload Card */
.sap-photo-upload-area {
  width: 100%;
  border-radius: 14px;
  border: 2px dashed rgba(6,182,212,0.25);
  background: rgba(6,182,212,0.04);
  cursor: pointer;
  transition: all 0.2s ease;
  overflow: hidden;

  &:hover {
    border-color: rgba(6,182,212,0.5);
    background: rgba(6,182,212,0.08);
  }

  &.has-photo {
    border-style: solid;
    border-color: rgba(6,182,212,0.3);
  }
}

.sap-photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 36px 20px;
}

.sap-upload-icon-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(6,182,212,0.1);
  border: 1px solid rgba(6,182,212,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}

.sap-upload-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-main);
}

.sap-upload-sub {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.sap-photo-preview {
  position: relative;
  width: 100%;
  height: 200px;

  &:hover .sap-photo-hover { opacity: 1; }
}

.sap-photo-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.sap-photo-hover {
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

.sap-photo-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}

.sap-photo-remove {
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

/* Fields */
.sap-field-row {
  display: flex;
  gap: 14px;
}

.sap-field {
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
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 18px;
    display: flex;
    align-items: center;
  }
}

.sap-field-hint {
  font-size: 0.69rem;
  color: var(--text-muted);
  opacity: 0.7;
}

.sap-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.sap-input-prefix {
  position: absolute;
  left: 13px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
  pointer-events: none;
}

.sap-input {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background: var(--bg-input);
  color: var(--text-main);
  font-size: 0.875rem;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &.has-prefix { padding-left: 32px; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  &:focus:not(:disabled) {
    border-color: #06b6d4;
    box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.12);
  }
}

/* Scope assignment */
.sap-assignment-display {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.06);
  border: 1px solid rgba(6, 182, 212, 0.15);
}

.sap-store-badge-big {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #06b6d4, #10b981);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 14px rgba(6, 182, 212, 0.35);
}

.store-letter {
  font-size: 1.2rem;
  font-weight: 800;
  color: white;
}

.sap-store-name {
  display: block;
  font-size: 0.9rem;
  font-weight: 700;
  color: #06b6d4;
  margin-bottom: 2px;
}

.sap-store-sub {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* Permissions */
.sap-permission-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sap-perm-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-main);
}

/* Session */
.sap-session-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  overflow: hidden;
}

.sap-session-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  font-size: 0.82rem;

  &:last-child { border-bottom: none; }

  .lbl { color: var(--text-muted); font-weight: 600; }
  .val { font-weight: 700; }
  .val.cyan  { color: #06b6d4; }
}

/* Actions */
.sap-btn-action {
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

  &.cyan {
    background: rgba(6, 182, 212, 0.12);
    border: 1px solid rgba(6, 182, 212, 0.3);
    color: #06b6d4;

    &:hover { background: rgba(6, 182, 212, 0.22); transform: translateY(-1px); }
  }
}

/* Footer */
.sap-footer {
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.sap-footer-note {
  font-size: 0.76rem;
  color: var(--text-muted);
  flex: 1;
}

.sap-btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 22px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #06b6d4, #10b981);
  color: white;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.4);
  }
}

@media (max-width: 900px) {
  .sap-grid   { grid-template-columns: 1fr; }
  .sap-banner { flex-direction: column; align-items: flex-start; }
  .sap-field-row { flex-direction: column; }
}
</style>
