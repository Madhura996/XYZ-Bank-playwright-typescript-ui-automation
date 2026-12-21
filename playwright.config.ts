import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  expect: {
    timeout: 8000
  },
  testDir: './tests', 
  fullyParallel: true,  
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },
  globalSetup: require.resolve('./global-setup.ts'),
  globalTeardown: require.resolve('./global-teardown.ts'),

  /* Configure projects for major browsers */
  projects: [
    {
      name:'teardown',
      testMatch: 'cleanup-teardown.ts',      
    },
    {
      name:'smoke-test',
      testMatch: 'smoke.spec.ts',
      teardown: 'teardown',
    },

    {
      name:'regression',
       use: { ...devices['Desktop Chrome'] },
       dependencies: ['smoke-test'],
    },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },  
  
  ],

});