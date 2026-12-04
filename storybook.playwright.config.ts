import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./storybook-tests',timeout:90000,fullyParallel:true,workers:2,outputDir:'test-results/storybook',
  use:{baseURL:'http://127.0.0.1:6006',browserName:'chromium',reducedMotion:'reduce',launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}},
  webServer:{command:'npm run storybook:serve',url:'http://127.0.0.1:6006/index.json',reuseExistingServer:!process.env.CI,timeout:180000},
})
