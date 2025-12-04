import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: "https://github.com/Hafiz-Muhammad-Hasnain/Mobile-Computing",  // 👈 Add this line
})
