import { expect, test } from '../../src/fixtures/test.ts'
import { formatPrice } from '../../src/utils/format-price.ts'
import { last } from '../../src/utils/last.ts'

/**
 * A guest chooses a size on the product page and adds the product to the cart.
 *
 * Checks the cart counter in the header, then the size, the quantity
 * and the total on the cart page.
 */
test('SF-03: guest adds the chosen size to the cart', async ({
  productPage,
  cartPage,
  newProduct,
  product,
}) => {
  // The store preselects the first size, so the test picks another one.
  const size = last(newProduct.sizes, 'size')
  const quantity = '1'

  await productPage.open(product.handle)
  await productPage.chooseSize(size)
  await productPage.addToCart()
  await expect(productPage.cartLink).toHaveText(`Cart (${quantity})`)

  await productPage.cartLink.click()
  await expect(cartPage.item(product.title)).toContainText(`Variant: ${size}`)
  await expect(cartPage.quantity(product.title)).toHaveValue(quantity)
  await expect(cartPage.total).toHaveText(formatPrice(newProduct.price))
})
