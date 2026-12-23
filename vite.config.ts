import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')

  return {
    plugins: [react(), tailwindcss()],
    // GitHub Actions 배포 시 레포지토리 이름에 맞춰 자동으로 base 경로가 주입됩니다.
    base: env.VITE_BASE_PATH || './',
  }
})
