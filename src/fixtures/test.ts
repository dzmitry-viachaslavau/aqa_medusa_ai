import { test as base } from '@playwright/test'
import { AdminApi } from '../api/admin-api.ts'
import { StoreApi } from '../api/store-api.ts'

interface TestFixtures {
  storeApi: StoreApi
}

interface WorkerFixtures {
  publishableKey: string
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
  publishableKey: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext()
      const admin = await AdminApi.login(context)
      await use(await admin.getPublishableKey())
      await context.dispose()
    },
    { scope: 'worker' },
  ],

  storeApi: async ({ request, publishableKey }, use) => {
    await use(new StoreApi(request, publishableKey))
  },
})

export { expect } from '@playwright/test'
