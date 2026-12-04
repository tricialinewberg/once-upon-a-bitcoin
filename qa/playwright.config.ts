import { defineConfig } from '@playwright/test'
import { resolve } from 'node:path'
export default defineConfig({
  testDir: './tests', timeout: 90000, workers: 2,
  reporter: [['list'], ['json', {outputFile:resolve(process.cwd(),'qa-results/report.json')}]],
  outputDir:resolve(process.cwd(),'qa-results/attachments'),
  use:{browserName:'chromium',reducedMotion:'reduce',baseURL:'http://127.0.0.1:4173'},
  webServer:[
    {command:'npm run preview -- --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false,cwd:process.cwd()},
    {command:'node .storybook/serve.mjs',url:'http://127.0.0.1:6006',reuseExistingServer:false,cwd:process.cwd()},
  ],
  projects:[{name:'320',use:{viewport:{width:320,height:800}}},{name:'390',use:{viewport:{width:390,height:844}}},{name:'1440',use:{viewport:{width:1440,height:900}}}]
})
