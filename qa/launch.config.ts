import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./launch', workers:1, timeout:120000, retries:0,
  use:{browserName:'chromium',baseURL:'http://127.0.0.1:4173',reducedMotion:'no-preference',launchOptions:{args:['--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run preview -- --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false,cwd:process.cwd()},
})
