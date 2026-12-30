import { expect, test } from '../../src/fixtures/test.ts'

test('API-01: product list matches the schema', async ({ storeApi, product }) => {
  const { products, count } = await storeApi.listProducts({ id: product.id })

  expect(products).toEqual([product])
  expect(count).toBe(1)
})
