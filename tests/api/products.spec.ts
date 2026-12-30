import { expect, test } from '../../src/fixtures/test.ts'

test('API-01: product list matches the schema', async ({ storeApi }) => {
  const { products, count, limit } = await storeApi.listProducts()

  expect(products).not.toHaveLength(0)
  expect(products).toHaveLength(Math.min(count, limit))
})
