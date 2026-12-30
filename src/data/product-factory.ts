import { faker } from '@faker-js/faker'
import type { NewProduct } from '../api/product.ts'

export function buildProduct(overrides: Partial<NewProduct> = {}): NewProduct {
  return {
    title: `${faker.commerce.productName()} ${faker.string.alphanumeric(8)}`,
    sizes: ['S', 'M'],
    price: faker.number.int({ min: 10, max: 100 }),
    ...overrides,
  }
}
