import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { ApiClient } from './api-client.ts'
import { productSchema } from './product.ts'

const productListSchema = z.object({
  products: z.array(productSchema),
  count: z.int().nonnegative(),
  limit: z.int().positive(),
})

export type ProductList = z.infer<typeof productListSchema>

export class StoreApi extends ApiClient {
  constructor(request: APIRequestContext, publishableKey: string) {
    super(request, { 'x-publishable-api-key': publishableKey })
  }

  async listProducts(filter: { id?: string } = {}): Promise<ProductList> {
    return this.get('/store/products', productListSchema, filter)
  }
}
