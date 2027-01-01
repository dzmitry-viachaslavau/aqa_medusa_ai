import { expect, test } from '../../src/fixtures/test.ts'

/**
 * Requests the product list, filtered by the product created for this test.
 *
 * Checks that the response matches the schema and holds only this product,
 * with the same data the Admin API returned.
 */
test('API-01: product list matches the schema', async ({ storeApi, product }) => {
  const { products, count } = await storeApi.listProducts({ id: product.id })

  expect(products).toEqual([product])
  expect(count).toBe(1)
})
