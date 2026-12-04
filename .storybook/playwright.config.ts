import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:6006', browserName: 'chromium' },
  webServer: { command: 'node .storybook/serve.mjs', url: 'http://127.0.0.1:6006', reuseExistingServer: false, cwd: process.cwd() },
  projects: [
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
  ],
})
