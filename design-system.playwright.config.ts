import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./design-system-tests',timeout:90000,fullyParallel:false,
  use:{baseURL:'http://127.0.0.1:5173',browserName:'chromium',reducedMotion:'reduce',launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:!process.env.CI,timeout:120000},
})
