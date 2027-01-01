import { expect, test } from '@playwright/test'

/**
 * A guest opens the catalog from the menu and goes to a product.
 *
 * Checks that the product page shows the same title as the catalog card
 * and that the product can be added to the cart.
 */
test('guest opens a product from the catalog', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('link', { name: 'Store', exact: true }).click()

  const productCard = page.getByTestId('product-wrapper').first()
  const productTitle = await productCard.getByTestId('product-title').innerText()
  await productCard.click()

  await expect(page.getByRole('heading', { name: productTitle, exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeEnabled()
})
