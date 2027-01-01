import { expect, test } from '../../src/fixtures/test.ts'
import { first } from '../../src/utils/first.ts'

/**
 * Adds one piece of a product to the cart, then changes the quantity to three.
 *
 * Checks the cart items and the total after each step.
 */
test('API-02: cart recalculates the total when the quantity changes', async ({
  storeApi,
  cart,
  newProduct,
  product,
}) => {
  const variant = first(product.variants, 'variant')

  const withItem = await storeApi.addToCart(cart.id, variant.id, 1)
  expect(withItem.items).toMatchObject([
    { variant_id: variant.id, quantity: 1, unit_price: newProduct.price },
  ])
  expect(withItem.total).toBe(newProduct.price)

  const item = first(withItem.items, 'cart item')
  const updated = await storeApi.changeQuantity(cart.id, item.id, 3)
  expect(updated.items).toMatchObject([{ variant_id: variant.id, quantity: 3 }])
  expect(updated.total).toBe(newProduct.price * 3)
})

/**
 * Tries to add a variant that does not exist.
 *
 * Checks that the API answers 400 and that the cart stays empty.
 */
test('API-02: cart rejects a variant that does not exist', async ({ storeApi, cart }) => {
  await expect(storeApi.addToCart(cart.id, 'variant_missing', 1)).rejects.toThrow(
    /400 Bad Request[\s\S]*variant_missing do not exist/,
  )

  const unchanged = await storeApi.getCart(cart.id)
  expect(unchanged.items).toHaveLength(0)
})
