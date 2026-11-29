// E2E: builds the draft site (TODOs allowed) and serves it with vite preview. Uses installed Google Chrome.
import { defineConfig, devices } from '@playwright/test'

const PORT = 4190

export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e.ts',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${PORT}`, ...devices['Desktop Chrome'], channel: 'chrome' },
  webServer: {
    command: `npm run build:draft && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
