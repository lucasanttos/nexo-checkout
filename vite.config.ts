import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Centraliza a execução da interface e o ambiente dos testes de componentes.
export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: ['./src/test-setup.ts'] },
})
