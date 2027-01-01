import { faker } from '@faker-js/faker'
import type { NewProduct } from '../api/product.ts'

/**
 * Builds data for a new product. The title is random, so tests do not clash.
 *
 * @param overrides - fields that matter to the test, they replace the generated ones
 */
export function buildProduct(overrides: Partial<NewProduct> = {}): NewProduct {
  return {
    title: `${faker.commerce.productName()} ${faker.string.alphanumeric(8)}`,
    sizes: ['S', 'M'],
    price: faker.number.int({ min: 10, max: 100 }),
    ...overrides,
  }
}
