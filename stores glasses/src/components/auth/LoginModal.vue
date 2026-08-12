<template>
  <Teleport to="body">
    <div v-if="isOpen" class="ref-modal-overlay animate-fade-in" @click.self="$emit('close')">
      <!-- Outer Card Container with Blue Backdrop & Decorative Shapes -->
      <div class="ref-modal-wrapper">
        <!-- Floating Decorative 3D Shapes -->
        <svg class="bg-shape shape-ribbon1" viewBox="0 0 200 200" fill="none">
          <path d="M20,100 C40,40 100,40 120,100 C140,160 180,140 190,120" stroke="rgba(255,255,255,0.22)" stroke-width="28" stroke-linecap="round"/>
        </svg>
        <svg class="bg-shape shape-ribbon2" viewBox="0 0 200 200" fill="none">
          <path d="M10,60 C60,10 140,90 180,140" stroke="rgba(255,255,255,0.18)" stroke-width="24" stroke-linecap="round"/>
        </svg>
        <div class="bg-blur-circle circle1"></div>
        <div class="bg-blur-circle circle2"></div>

        <!-- Glassmorphism Center Card -->
        <div class="ref-glass-card">
          <!-- Close Button -->
          <button type="button" class="ref-close-btn" @click="$emit('close')">
            <Icon name="x" size="20" color="#ffffff" />
          </button>

          <!-- Top Brand Header -->
          <div class="ref-card-header">
            <span class="ref-brand-tag">Optics System</span>
            <h2 class="ref-card-title">
              <template v-if="activeMode === 'signup'">Sign up</template>
              <template v-else-if="activeMode === 'forgot'">Reset Password</template>
              <template v-else>Login</template>
            </h2>
          </div>

          <!-- Mode 1: Sign In Form -->
          <form v-if="activeMode === 'login'" @submit.prevent="handleLogin" class="ref-form">
            <div class="ref-field-group">
              <label class="ref-label">Username or Phone</label>
              <input 
                type="text" 
                v-model="loginUsernameOrPhone" 
                class="ref-input" 
                placeholder="username@gmail.com or 012345678" 
                required 
              />
            </div>

            <div class="ref-field-group">
              <label class="ref-label">Password</label>
              <div class="ref-input-wrap">
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="loginPassword" 
                  class="ref-input" 
                  placeholder="Password" 
                  required 
                />
                <button type="button" class="ref-pwd-eye" @click="showPassword = !showPassword">
                  <Icon :name="showPassword ? 'eye-off' : 'eye'" size="16" color="#64748b" />
                </button>
              </div>
              <div class="ref-forgot-row">
                <a href="#" @click.prevent="openForgotPasswordMode" class="ref-forgot-link">Forgot Password?</a>
              </div>
            </div>

            <div v-if="errorMessage" class="ref-error-banner animate-fade-in">
              <Icon name="alert-triangle" size="16" color="#ef4444" />
              <span>{{ errorMessage }}</span>
            </div>

            <button type="submit" class="ref-submit-btn" :disabled="isLoading">
              <span>{{ isLoading ? 'Authenticating...' : 'Sign in' }}</span>
            </button>

            <!-- Social Provider Button (Google only) -->
            <div class="ref-divider">
              <span class="ref-divider-line"></span>
              <span class="ref-divider-text">or continue with</span>
              <span class="ref-divider-line"></span>
            </div>

            <div class="ref-provider-row">
              <button type="button" class="ref-google-btn" title="Sign in with Google" @click="loginUsernameOrPhone = 'superadmin'; loginPassword = 'password123';">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Google</span>
              </button>
            </div>

            <!-- Footer Switch Link -->
            <div class="ref-bottom-row">
              <span class="ref-bottom-text">Don't have an account?</span>
              <button type="button" class="ref-register-link" @click="activeMode = 'signup'">Register for free</button>
            </div>
          </form>

          <!-- Mode 2: Sign Up Form -->
          <form v-else-if="activeMode === 'signup'" @submit.prevent="handleSignUp" class="ref-form">
            <div class="ref-field-group">
              <label class="ref-label">Username or Phone</label>
              <input 
                type="text" 
                v-model="signupUsernameOrPhone" 
                class="ref-input" 
                placeholder="username@gmail.com or 012345678" 
                required 
              />
            </div>

            <div class="ref-field-group">
              <label class="ref-label">Password</label>
              <div class="ref-input-wrap">
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="signupPassword" 
                  class="ref-input" 
                  placeholder="Password" 
                  required 
                />
                <button type="button" class="ref-pwd-eye" @click="showPassword = !showPassword">
                  <Icon :name="showPassword ? 'eye-off' : 'eye'" size="16" color="#64748b" />
                </button>
              </div>
            </div>

            <div class="ref-field-group">
              <label class="ref-label">Store Name</label>
              <input 
                type="text" 
                v-model="signupStoreName" 
                class="ref-input" 
                placeholder="Vision Care Optics & Eyewear" 
                required 
              />
            </div>

            <div class="ref-field-group">
              <label class="ref-label">Address</label>
              <input 
                type="text" 
                v-model="signupAddress" 
                class="ref-input" 
                placeholder="St 271, Phnom Penh, Cambodia" 
                required 
              />
            </div>

            <div v-if="errorMessage" class="ref-error-banner animate-fade-in">
              <Icon name="alert-triangle" size="16" color="#ef4444" />
              <span>{{ errorMessage }}</span>
            </div>

            <button type="submit" class="ref-submit-btn" :disabled="isLoading">
              <span>{{ isLoading ? 'Creating Account...' : 'Sign up' }}</span>
            </button>

            <!-- Footer Switch Link -->
            <div class="ref-bottom-row">
              <span class="ref-bottom-text">Already have an account?</span>
              <button type="button" class="ref-register-link" @click="activeMode = 'login'">Sign in</button>
            </div>
          </form>

          <!-- Mode 3: Forgot Password Recovery Steps -->
          <div v-else class="ref-form">
            <!-- Step 1: Input Phone Number -->
            <form v-if="forgotStep === 1" @submit.prevent="handleForgotStep1">
              <div class="ref-field-group">
                <label class="ref-label">Phone</label>
                <input 
                  type="text" 
                  v-model="forgotPhone" 
                  class="ref-input" 
                  placeholder="e.g. 012345678 or 098765432" 
                  required 
                />
              </div>

              <div v-if="errorMessage" class="ref-error-banner animate-fade-in" style="margin-top:10px">
                <Icon name="alert-triangle" size="16" color="#ef4444" />
                <span>{{ errorMessage }}</span>
              </div>

              <button type="submit" class="ref-submit-btn" style="margin-top:14px">
                <span>Submit</span>
              </button>

              <div class="ref-bottom-row">
                <button type="button" class="ref-register-link" @click="activeMode = 'login'">Back to Login</button>
              </div>
            </form>

            <!-- Step 2: Input OTP (6 individual square boxes matching user image) -->
            <form v-else-if="forgotStep === 2" @submit.prevent="handleForgotStep2">
              <!-- Prominent SMS Notification Box -->
              <div class="ref-sms-card animate-fade-in">
                <div class="sms-card-header">
                  <div class="sms-title-group">
                    <Icon name="message-square" size="16" color="#38bdf8" />
                    <span class="sms-title">SMS Notification</span>
                  </div>
                  <span class="sms-badge">Simulated SMS</span>
                </div>
                <div class="sms-card-body">
                  <p>Verification code sent to <strong>{{ forgotPhone }}</strong>:</p>
                  <div class="sms-otp-display">{{ currentGeneratedOtp || '849201' }}</div>
                </div>
                <button type="button" class="sms-autofill-btn" @click="autoFillOtp">
                  <Icon name="check-circle" size="14" />
                  <span>Auto-fill OTP Code</span>
                </button>
              </div>
              
              <div class="ref-field-group">
                <label class="ref-label">OTP (6-digit)</label>
                <div class="ref-otp-boxes-row" @paste="handleOtpPaste">
                  <input 
                    v-for="idx in 6" 
                    :key="idx"
                    :id="`otp-box-${idx - 1}`"
                    type="text" 
                    inputmode="numeric"
                    maxlength="1" 
                    :value="otpDigits[idx - 1]"
                    @input="onOtpInput(idx - 1, $event)"
                    @keydown="onOtpKeyDown(idx - 1, $event)"
                    class="ref-otp-single-box" 
                    :class="{ active: !!otpDigits[idx - 1] }"
                  />
                </div>
              </div>

              <div v-if="errorMessage" class="ref-error-banner animate-fade-in" style="margin-top:14px">
                <Icon name="alert-triangle" size="16" color="#ef4444" />
                <span>{{ errorMessage }}</span>
              </div>

              <button type="submit" class="ref-submit-btn" style="margin-top:16px">
                <span>Submit</span>
              </button>

              <div class="ref-bottom-row" style="gap: 12px">
                <button type="button" class="ref-register-link" @click="forgotStep = 1">Change Phone</button>
                <span style="color: rgba(255,255,255,0.4)">•</span>
                <button type="button" class="ref-register-link" @click="activeMode = 'login'">Back to Login</button>
              </div>
            </form>

            <!-- Step 3: Create New Password & Confirm Password -->
            <form v-else-if="forgotStep === 3" @submit.prevent="handleForgotStep3">
              <div class="ref-field-group">
                <label class="ref-label">Create New Password:</label>
                <div class="ref-input-wrap">
                  <input 
                    :type="showPassword ? 'text' : 'password'" 
                    v-model="newPassword" 
                    class="ref-input" 
                    placeholder="New password" 
                    required 
                  />
                  <button type="button" class="ref-pwd-eye" @click="showPassword = !showPassword">
                    <Icon :name="showPassword ? 'eye-off' : 'eye'" size="16" color="#64748b" />
                  </button>
                </div>
              </div>

              <div class="ref-field-group" style="margin-top:10px">
                <label class="ref-label">Confirm Password:</label>
                <div class="ref-input-wrap">
                  <input 
                    :type="showPassword ? 'text' : 'password'" 
                    v-model="confirmPassword" 
                    class="ref-input" 
                    placeholder="Confirm password" 
                    required 
                  />
                </div>
              </div>

              <div v-if="errorMessage" class="ref-error-banner animate-fade-in" style="margin-top:10px">
                <Icon name="alert-triangle" size="16" color="#ef4444" />
                <span>{{ errorMessage }}</span>
              </div>

              <button type="submit" class="ref-submit-btn" style="margin-top:14px">
                <span>Submit</span>
              </button>

              <div class="ref-bottom-row">
                <button type="button" class="ref-register-link" @click="activeMode = 'login'">Back to Login</button>
              </div>
            </form>

            <!-- Step 4: 5-Second Loading Animation & Redirect -->
            <div v-else-if="forgotStep === 4" class="ref-loading-container animate-fade-in">
              <div class="ref-spinner"></div>
              <h4 class="ref-loading-title">Updating Password...</h4>
              <p class="ref-loading-desc">Please wait <strong>{{ countdown }}s</strong> while we secure your account credentials</p>
              <div class="ref-progress-bar">
                <div class="ref-progress-fill" :style="{ width: `${((5 - countdown) / 5) * 100}%` }"></div>
              </div>
              <div class="ref-bottom-row" style="margin-top: 18px">
                <button type="button" class="ref-register-link" @click="cancelAndGoToLogin">Back to Login</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useGlassesSystem } from '../../composables/useGlassesSystem';
import Icon from '../common/Icon.vue';

const props = defineProps<{
  isOpen: boolean;
  initialMode?: 'login' | 'signup' | 'forgot';
}>();

const emit = defineEmits(['close']);

const { 
  loginWithGmail, 
  registerUser, 
  requestPhoneOTP, 
  verifyPhoneOTP, 
  resetPasswordWithPhone, 
  showToast 
} = useGlassesSystem();

const activeMode = ref<'login' | 'signup' | 'forgot'>(props.initialMode || 'login');

// Login form state
const loginUsernameOrPhone = ref('superadmin');
const loginPassword = ref('password123');

// Signup form state
const signupUsernameOrPhone = ref('');
const signupPassword = ref('');
const signupStoreName = ref('');
const signupAddress = ref('');

// Forgot password recovery state
const forgotStep = ref<1 | 2 | 3 | 4>(1);
const forgotPhone = ref('012345678');
const forgotOtp = ref('');
const currentGeneratedOtp = ref('');
const otpDigits = ref<string[]>(['', '', '', '', '', '']);
const newPassword = ref('');
const confirmPassword = ref('');
const countdown = ref(5);
let timerInterval: any = null;

const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref('');

const autoFillOtp = () => {
  if (!currentGeneratedOtp.value) return;
  const digits = currentGeneratedOtp.value.split('');
  for (let i = 0; i < 6; i++) {
    otpDigits.value[i] = digits[i] || '';
  }
  forgotOtp.value = currentGeneratedOtp.value;
};

const onOtpInput = (index: number, event: Event) => {
  const input = event.target as HTMLInputElement;
  const val = input.value.replace(/[^0-9]/g, '').slice(-1);
  otpDigits.value[index] = val;
  input.value = val;
  forgotOtp.value = otpDigits.value.join('');

  if (val && index < 5) {
    setTimeout(() => {
      const nextEl = document.getElementById(`otp-box-${index + 1}`);
      if (nextEl) nextEl.focus();
    }, 10);
  }
};

const onOtpKeyDown = (index: number, event: KeyboardEvent) => {
  if (event.key === 'Backspace' && !otpDigits.value[index] && index > 0) {
    setTimeout(() => {
      const prevEl = document.getElementById(`otp-box-${index - 1}`);
      if (prevEl) prevEl.focus();
    }, 10);
  }
};

const handleOtpPaste = (event: ClipboardEvent) => {
  const pasteData = event.clipboardData?.getData('text') || '';
  const digits = pasteData.replace(/[^0-9]/g, '').slice(0, 6).split('');
  if (digits.length > 0) {
    for (let i = 0; i < 6; i++) {
      otpDigits.value[i] = digits[i] || '';
    }
    forgotOtp.value = otpDigits.value.join('');
    const focusIdx = Math.min(digits.length, 5);
    setTimeout(() => {
      const targetEl = document.getElementById(`otp-box-${focusIdx}`);
      if (targetEl) targetEl.focus();
    }, 10);
  }
};

const openForgotPasswordMode = () => {
  activeMode.value = 'forgot';
  forgotStep.value = 1;
  errorMessage.value = '';
  forgotPhone.value = loginUsernameOrPhone.value || '012345678';
  otpDigits.value = ['', '', '', '', '', ''];
  forgotOtp.value = '';
};

const cancelAndGoToLogin = () => {
  if (timerInterval) clearInterval(timerInterval);
  activeMode.value = 'login';
};

const handleLogin = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  const result = await loginWithGmail(loginUsernameOrPhone.value, loginPassword.value);
  isLoading.value = false;

  if (result.success) {
    emit('close');
  } else {
    errorMessage.value = result.message || 'Login failed. Check username/phone & password.';
  }
};

const handleSignUp = async () => {
  if (!signupUsernameOrPhone.value || !signupPassword.value || !signupStoreName.value || !signupAddress.value) {
    errorMessage.value = 'Please fill out all required fields.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  const result = await registerUser({
    usernameOrPhone: signupUsernameOrPhone.value,
    password: signupPassword.value,
    storeName: signupStoreName.value,
    address: signupAddress.value,
  });

  isLoading.value = false;

  if (result.success) {
    emit('close');
  } else {
    errorMessage.value = result.message || 'Registration failed. Please try again.';
  }
};

/* Step 1: Submit Phone Number */
const handleForgotStep1 = async () => {
  if (!forgotPhone.value.trim()) {
    errorMessage.value = 'Please enter a valid phone number.';
    return;
  }
  errorMessage.value = '';
  otpDigits.value = ['', '', '', '', '', ''];
  forgotOtp.value = '';
  const res = await requestPhoneOTP(forgotPhone.value);
  if (res.success) {
    currentGeneratedOtp.value = res.otp || '849201';
    forgotStep.value = 2;
    setTimeout(() => {
      const firstBox = document.getElementById('otp-box-0');
      if (firstBox) firstBox.focus();
    }, 100);
  }
};

/* Step 2: Verify 6-digit OTP */
const handleForgotStep2 = () => {
  const currentCode = otpDigits.value.join('');
  forgotOtp.value = currentCode;
  if (!currentCode || currentCode.length !== 6) {
    errorMessage.value = 'Please enter a 6-digit OTP code.';
    return;
  }
  const res = verifyPhoneOTP(forgotPhone.value, currentCode);
  if (res.success) {
    errorMessage.value = '';
    forgotStep.value = 3;
  } else {
    errorMessage.value = res.message || 'Invalid OTP code.';
  }
};

/* Step 3: Create & Confirm New Password */
const handleForgotStep3 = async () => {
  if (!newPassword.value || !confirmPassword.value) {
    errorMessage.value = 'Please fill out both password fields.';
    return;
  }
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match. Please re-enter.';
    return;
  }
  if (newPassword.value.length < 4) {
    errorMessage.value = 'Password must be at least 4 characters long.';
    return;
  }

  errorMessage.value = '';
  await resetPasswordWithPhone(forgotPhone.value, newPassword.value);
  
  // Enter Step 4: 5-Second Loading Countdown
  forgotStep.value = 4;
  countdown.value = 5;

  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    countdown.value -= 1;
    if (countdown.value <= 0) {
      clearInterval(timerInterval);
      // Redirect back to Login Page
      loginUsernameOrPhone.value = forgotPhone.value;
      loginPassword.value = newPassword.value;
      activeMode.value = 'login';
      showToast('Password Updated', 'Your password has been changed. You can now sign in.', 'success');
    }
  }, 1000);
};
</script>

<style scoped>
.ref-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(12px);
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* Outer Card Container matching Reference Image */
.ref-modal-wrapper {
  position: relative;
  width: 100%;
  max-width: 780px;
  min-height: 480px;
  border-radius: 28px;
  background: linear-gradient(135deg, #1d6adb 0%, #0d4ba6 45%, #052456 100%);
  box-shadow: 0 25px 60px rgba(0, 20, 60, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.15);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

/* Floating Decorative 3D Shapes */
.bg-shape {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}

.shape-ribbon1 {
  width: 320px;
  height: 320px;
  top: -40px;
  left: -40px;
  opacity: 0.6;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3));
}

.shape-ribbon2 {
  width: 360px;
  height: 360px;
  bottom: -60px;
  right: -50px;
  opacity: 0.5;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3));
}

.bg-blur-circle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.circle1 {
  width: 240px;
  height: 240px;
  top: 10%;
  right: 5%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%);
  filter: blur(40px);
}

.circle2 {
  width: 280px;
  height: 280px;
  bottom: 5%;
  left: 10%;
  background: radial-gradient(circle, rgba(2, 132, 199, 0.4) 0%, transparent 70%);
  filter: blur(50px);
}

/* Glassmorphism Inner Card */
.ref-glass-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  padding: 34px 32px 30px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

/* Close Button */
.ref-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
}

/* Header Text */
.ref-card-header {
  margin-bottom: 20px;
}

.ref-brand-tag {
  display: block;
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  opacity: 0.95;
  letter-spacing: 0.2px;
}

.ref-card-title {
  font-size: 2.2rem;
  font-weight: 800;
  color: #ffffff;
  margin-top: 2px;
  line-height: 1.1;
  letter-spacing: -0.5px;
}

/* Form Fields */
.ref-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ref-field-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ref-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
}

.ref-step-desc {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 6px;
}

.ref-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.ref-input {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: #ffffff;
  color: #0f172a;
  font-size: 0.88rem;
  font-weight: 500;
  outline: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.3);
  }
}

.ref-sms-card {
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid rgba(56, 189, 248, 0.45);
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.sms-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sms-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sms-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: #38bdf8;
}

.sms-badge {
  font-size: 0.68rem;
  font-weight: 600;
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
  padding: 2px 8px;
  border-radius: 99px;
}

.sms-card-body p {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 6px;
}

.sms-otp-display {
  font-size: 1.65rem;
  font-weight: 900;
  letter-spacing: 8px;
  color: #ffffff;
  background: rgba(56, 189, 248, 0.15);
  border: 1.5px dashed rgba(56, 189, 248, 0.5);
  border-radius: 10px;
  padding: 6px 12px;
  text-align: center;
}

.sms-autofill-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #38bdf8;
  color: #0f172a;
  border: none;
  border-radius: 8px;
  padding: 9px;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #7dd3fc;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(56, 189, 248, 0.3);
  }
}

.ref-otp-boxes-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.ref-otp-single-box {
  width: 50px;
  height: 54px;
  border-radius: 12px;
  background: #ffffff;
  border: 2px solid rgba(255, 255, 255, 0.4);
  color: #0f172a;
  font-size: 1.35rem;
  font-weight: 800;
  text-align: center;
  outline: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);

  &:focus, &.active {
    border-color: #38bdf8;
    box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.35);
    transform: translateY(-2px);
  }
}

.ref-pwd-eye {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
}

/* Forgot Password Row */
.ref-forgot-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 2px;
}

.ref-forgot-link {
  font-size: 0.76rem;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;

  &:hover {
    color: #ffffff;
    text-decoration: underline;
  }
}

/* Error Banner */
.ref-error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #ffffff;
  font-size: 0.78rem;
}

/* Submit Button */
.ref-submit-btn {
  width: 100%;
  height: 44px;
  border-radius: 10px;
  background: #061a3a;
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(3, 21, 50, 0.5);
  margin-top: 4px;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #031128;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(3, 21, 50, 0.7);
  }
}

/* Divider */
.ref-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 6px 0;
}

.ref-divider-line {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.25);
}

.ref-divider-text {
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.8);
}

/* Social Provider Row */
.ref-provider-row {
  display: flex;
  gap: 10px;
}

.ref-google-btn {
  width: 100%;
  height: 40px;
  border-radius: 10px;
  background: #ffffff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #0f172a;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    background: #f8fafc;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

/* Bottom Row Link */
.ref-bottom-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 10px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.85);
}

.ref-bottom-text {
  color: rgba(255, 255, 255, 0.85);
}

.ref-register-link {
  background: transparent;
  border: none;
  color: #ffffff;
  font-weight: 800;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    opacity: 0.9;
  }
}

/* 5-Second Loading Animation Styles */
.ref-loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 16px 0;
}

.ref-spinner {
  width: 44px;
  height: 44px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
  margin-bottom: 14px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.ref-loading-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 4px;
}

.ref-loading-desc {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 16px;
}

.ref-progress-bar {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 99px;
  overflow: hidden;
}

.ref-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8, #10b981);
  transition: width 1s linear;
}

@media (max-width: 640px) {
  .ref-modal-wrapper {
    padding: 20px 12px;
    border-radius: 20px;
  }
  .ref-glass-card {
    padding: 24px 20px 20px;
  }
  .ref-card-title {
    font-size: 1.8rem;
  }
}
</style>
