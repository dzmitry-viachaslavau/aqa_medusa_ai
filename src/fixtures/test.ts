import { test as base } from '@playwright/test'
import { AdminApi } from '../api/admin-api.ts'
import type { Cart } from '../api/cart.ts'
import type { NewProduct, Product } from '../api/product.ts'
import { StoreApi } from '../api/store-api.ts'
import { buildProduct } from '../data/product-factory.ts'
import { CartPage } from '../pages/cart-page.ts'
import { ProductPage } from '../pages/product-page.ts'

interface TestFixtures {
  /** Store API client. */
  storeApi: StoreApi
  /** Data of the product that the `product` fixture creates. */
  newProduct: NewProduct
  /** Product created for this test and deleted after it. */
  product: Product
  /** Empty cart created through the API. */
  cart: Cart
  /** Product page, not opened yet. */
  productPage: ProductPage
  /** Cart page, not opened yet. */
  cartPage: CartPage
}

interface WorkerFixtures {
  /** Admin API client. Signs in once per worker. */
  adminApi: AdminApi
  /** Key for the Store API. Read once per worker. */
  publishableKey: string
}

/**
 * Playwright `test` with the fixtures of this project.
 * Tests import it from here, not from `@playwright/test`.
 */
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

  newProduct: async ({}, use) => {
    await use(buildProduct())
  },

  product: async ({ adminApi, newProduct }, use) => {
    const product = await adminApi.createProduct(newProduct)
    await use(product)
    await adminApi.deleteProduct(product.id)
  },

  cart: async ({ storeApi }, use) => {
    await use(await storeApi.createCart())
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page))
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page))
  },
})

export { expect } from '@playwright/test'
