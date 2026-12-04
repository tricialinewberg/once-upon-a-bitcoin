import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./storybook-tests',timeout:90000,fullyParallel:false,
  use:{baseURL:'http://127.0.0.1:6006',browserName:'chromium',reducedMotion:'reduce',launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run storybook -- --ci',url:'http://127.0.0.1:6006',reuseExistingServer:!process.env.CI,timeout:180000},
})
