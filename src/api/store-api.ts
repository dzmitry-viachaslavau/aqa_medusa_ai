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

/** One page of the product list. */
export type ProductList = z.infer<typeof productListSchema>

/** Client for the Medusa Store API, the one the storefront uses. */
export class StoreApi extends ApiClient {
  /**
   * @param request - Playwright HTTP client
   * @param publishableKey - key from `AdminApi.getPublishableKey`
   */
  constructor(request: APIRequestContext, publishableKey: string) {
    super(request, { 'x-publishable-api-key': publishableKey })
  }

  /**
   * Returns published products.
   *
   * @param filter - pass an `id` to get only that product
   */
  async listProducts(filter: { id?: string } = {}): Promise<ProductList> {
    return this.get('/store/products', productListSchema, filter)
  }

  /** Creates an empty cart. */
  async createCart(): Promise<Cart> {
    const { cart } = await this.post('/store/carts', cartResponseSchema, {})
    return cart
  }

  /**
   * Returns the current state of a cart.
   *
   * @param id - cart id, starts with `cart_`
   */
  async getCart(id: string): Promise<Cart> {
    const { cart } = await this.get(`/store/carts/${id}`, cartResponseSchema)
    return cart
  }

  /**
   * Adds a product variant to a cart.
   *
   * @param cartId - cart id
   * @param variantId - id of the variant, not of the product
   * @param quantity - how many pieces to add
   * @returns the updated cart
   * @throws Error if the variant does not exist
   */
  async addToCart(cartId: string, variantId: string, quantity: number): Promise<Cart> {
    const { cart } = await this.post(`/store/carts/${cartId}/line-items`, cartResponseSchema, {
      variant_id: variantId,
      quantity,
    })
    return cart
  }

  /**
   * Sets a new quantity for an item that is already in the cart.
   *
   * @param cartId - cart id
   * @param itemId - id of the cart item, not of the variant
   * @param quantity - new quantity, replaces the old one
   * @returns the updated cart
   */
  async changeQuantity(cartId: string, itemId: string, quantity: number): Promise<Cart> {
    const { cart } = await this.post(
      `/store/carts/${cartId}/line-items/${itemId}`,
      cartResponseSchema,
      { quantity },
    )
    return cart
  }
}
