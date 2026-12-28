import { defineConfig, devices }
    from '@playwright/test'
import { env } from './src/config/env.ts'

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    reporter: [['list'], ['html', {open: 'never' }]],
    use: {
        baseURL: env.storeUrl,
        trace: 'retain-on-failure',
    },
    projects: [
        {
            name: 'storefront',
            testDir: './tests/storefront',
            use: { ...devices['Desktop Chrome'], channel:
            'chrome'},
        },
    ],
})