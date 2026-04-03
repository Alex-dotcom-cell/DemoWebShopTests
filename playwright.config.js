// playwright.config.js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',                // папка с тестами
  timeout: 60000,                     // максимальное время на тест
  expect: {
    timeout: 10000,                   // ожидание видимости элементов
  },
  retries: 1,                         // количество повторов на случай падения
  reporter: [['html', { open: 'on-failure' }]], // html отчет
  use: {
    baseURL: 'https://demowebshop.tricentis.com',
    headless: false,                  // для визуального запуска
    viewport: { width: 1280, height: 720 },
    actionTimeout: 30000,
    ignoreHTTPSErrors: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});