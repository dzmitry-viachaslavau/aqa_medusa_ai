import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { ApiClient } from './api-client.ts'
import { productSchema } from './product.ts'
import { type Cart, cartSchema } from './cart.ts'

const productListSchema = z.object({
  products: z.array(productSchema),
  count: z.int().nonnegative(),
  limit: z.int().positive(),
})

const cartResponseSchema = z.object({ cart: cartSchema })

export type ProductList = z.infer<typeof productListSchema>

export class StoreApi extends ApiClient {
  constructor(request: APIRequestContext, publishableKey: string) {
    super(request, { 'x-publishable-api-key': publishableKey })
  }

  async listProducts(filter: { id?: string } = {}): Promise<ProductList> {
    return this.get('/store/products', productListSchema, filter)
  }

  async createCart(): Promise<Cart> {
    const { cart } = await this.post('/store/carts', cartResponseSchema, {})
    return cart
  }

  async getCart(id: string): Promise<Cart> {
    const { cart } = await this.get(`/store/carts/${id}`, cartResponseSchema)
    return cart
  }

  async addToCart(cartId: string, variantId: string, quantity: number): Promise<Cart> {
    const { cart } = await this.post(`/store/carts/${cartId}/line-items`, cartResponseSchema, {
      variant_id: variantId,
      quantity,
    })
    return cart
  }

  async changeQuantity(cartId: string, itemId: string, quantity: number): Promise<Cart> {
    const { cart } = await this.post(
      `/store/carts/${cartId}/line-items/${itemId}`,
      cartResponseSchema,
      { quantity },
    )
    return cart
  }
}
