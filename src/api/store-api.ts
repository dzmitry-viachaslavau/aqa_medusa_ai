import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { env } from '../config/env.ts'

const productSchema = z.object({
  id: z.string().startsWith('prod_'),
  title: z.string().min(1),
  handle: z.string().min(1),
  variants: z.array(
    z.object({
      id: z.string().startsWith('variant_'),
      title: z.string().min(1),
    }),
  ),
})

const productListSchema = z.object({
  products: z.array(productSchema),
  count: z.int().nonnegative(),
  limit: z.int().positive(),
})

export type Product = z.infer<typeof productSchema>
export type ProductList = z.infer<typeof productListSchema>

export class StoreApi {
  private readonly request: APIRequestContext
  private readonly publishableKey: string

  constructor(request: APIRequestContext, publishableKey: string) {
    this.request = request
    this.publishableKey = publishableKey
  }

  async listProducts(): Promise<ProductList> {
    return this.get('/store/products', productListSchema)
  }

  private async get<T>(path: string, schema: z.ZodType<T>): Promise<T> {
    const response = await this.request.get(`${env.apiUrl}${path}`, {
      headers: { 'x-publishable-api-key': this.publishableKey },
      failOnStatusCode: true,
    })
    return schema.parse(await response.json())
  }
}
