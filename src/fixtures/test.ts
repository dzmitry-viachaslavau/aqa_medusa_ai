import { test as base } from '@playwright/test'
import { AdminApi } from '../api/admin-api.ts'
import type { Product } from '../api/product.ts'
import { StoreApi } from '../api/store-api.ts'
import { buildProduct } from '../data/product-factory.ts'

interface TestFixtures {
  storeApi: StoreApi
  product: Product
}

interface WorkerFixtures {
  adminApi: AdminApi
  publishableKey: string
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
  adminApi: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext()
      await use(await AdminApi.login(context))
      await context.dispose()
    },
    { scope: 'worker' },
  ],

  publishableKey: [
    async ({ adminApi }, use) => {
      await use(await adminApi.getPublishableKey())
    },
    { scope: 'worker' },
  ],

  storeApi: async ({ request, publishableKey }, use) => {
    await use(new StoreApi(request, publishableKey))
  },

  product: async ({ adminApi }, use) => {
    const product = await adminApi.createProduct(buildProduct())
    await use(product)
    await adminApi.deleteProduct(product.id)
  },
})

export { expect } from '@playwright/test'
