import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// Copy uploaded QR code PNG file to public folder
const srcQr = 'C:/Users/U-ser/.gemini/antigravity-ide/brain/7f9a45b2-37be-498d-9de7-21e8222fac17/media__1786177810399.png'
const destQr = fileURLToPath(new URL('./public/telegram-qr.png', import.meta.url))
try {
  if (fs.existsSync(srcQr)) {
    fs.copyFileSync(srcQr, destQr)
    console.log('✓ Successfully copied Telegram QR image to public/telegram-qr.png')
  }
} catch (err) {
  console.error('Failed to copy QR image:', err)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
