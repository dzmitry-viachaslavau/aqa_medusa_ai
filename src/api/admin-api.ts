import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { env } from '../config/env.ts'
import { ApiClient } from './api-client.ts'
import { type NewProduct, type Product, productSchema } from './product.ts'
import { first } from '../utils/first.ts'

const loginSchema = z.object({ token: z.string().min(1) })

const apiKeysSchema = z.object({
  api_keys: z.array(z.object({ token: z.string().min(1) })),
})

const salesChannelsSchema = z.object({
  sales_channels: z.array(z.object({ id: z.string().min(1) })),
})

const shippingProfilesSchema = z.object({
  shipping_profiles: z.array(z.object({ id: z.string().min(1) })),
})

const createdProductSchema = z.object({ product: productSchema })

/** Client for the Medusa Admin API. Prepares and removes test data. */
export class AdminApi extends ApiClient {
  private constructor(request: APIRequestContext, token: string) {
    super(request, { Authorization: `Bearer ${token}` })
  }

  /**
   * Signs in with the admin credentials from the environment.
   *
   * @param request - Playwright HTTP client
   * @returns a client that sends the admin token with every request
   */
  static async login(request: APIRequestContext): Promise<AdminApi> {
    const response = await request.post(`${env.apiUrl}/auth/user/emailpass`, {
      data: {
        email: env.adminEmail,
        password: env.adminPassword,
      },
      failOnStatusCode: true,
    })
    const { token } = loginSchema.parse(await response.json())
    return new AdminApi(request, token)
  }

  /** Returns the key that every Store API request needs. */
  async getPublishableKey(): Promise<string> {
    const { api_keys } = await this.get('/admin/api-keys', apiKeysSchema, { type: 'publishable' })
    return first(api_keys, 'publishable key').token
  }

  /**
   * Creates a published product with one variant per size, all at the same price.
   * Stock is not tracked, so the product never runs out.
   *
   * @param newProduct - title, sizes and price in euros
   * @returns the created product
   */
  async createProduct({ title, sizes, price }: NewProduct): Promise<Product> {
    const { sales_channels } = await this.get('/admin/sales-channels', salesChannelsSchema)
    const { shipping_profiles } = await this.get('/admin/shipping-profiles', shippingProfilesSchema)

    const { product } = await this.post('/admin/products', createdProductSchema, {
      title,
      status: 'published',
      sales_channels: [{ id: first(sales_channels, 'sales channel').id }],
      shipping_profile_id: first(shipping_profiles, 'shipping profile').id,
      options: [{ title: 'Size', values: sizes }],
      variants: sizes.map((size) => ({
        title: size,
        options: { Size: size },
        manage_inventory: false,
        prices: [{ currency_code: 'eur', amount: price }],
      })),
    })
    return product
  }

  /**
   * Deletes a product.
   *
   * @param id - product id, starts with `prod_`
   */
  async deleteProduct(id: string): Promise<void> {
    await this.delete(`/admin/products/${id}`)
  }
}
